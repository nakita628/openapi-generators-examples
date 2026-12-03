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

export function getBenefitsKey() {
  return ['Benefits'] as const
}

export function getDeductionsKey() {
  return ['Deductions'] as const
}

export function getEarningsOrdersKey() {
  return ['EarningsOrders'] as const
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

export function getPayslipsKey() {
  return ['Payslips'] as const
}

export function getReimbursementsKey() {
  return ['Reimbursements'] as const
}

export function getSettingsKey() {
  return ['Settings'] as const
}

export function getStatutoryLeavesKey() {
  return ['StatutoryLeaves'] as const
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

export function getEmployeesEmployeeIDUkopeningbalancesQueryKey(
  params: Parameters<typeof client.Employees>[0],
) {
  return ['Employees', '/Employees/{EmployeeID}/ukopeningbalances', params] as const
}

export function getEmployeesEmployeeIDUkopeningbalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDUkopeningbalancesQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDUkopeningbalancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .ukopeningbalances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDUkopeningbalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDUkopeningbalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDUkopeningbalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDUkopeningbalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDUkopeningbalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDUkopeningbalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutEmployeesEmployeeIDUkopeningbalancesMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/ukopeningbalances', 'PUT'] as const
}

export function getPutEmployeesEmployeeIDUkopeningbalancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['put']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmployeesEmployeeIDUkopeningbalancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).ukopeningbalances.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmployeesEmployeeIDUkopeningbalances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['put']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEmployeesEmployeeIDUkopeningbalancesMutationOptions<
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

export function getPostEmployeesEmployeeIDUkopeningbalancesMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/ukopeningbalances', 'POST'] as const
}

export function getPostEmployeesEmployeeIDUkopeningbalancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDUkopeningbalancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).ukopeningbalances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDUkopeningbalances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['ukopeningbalances']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['ukopeningbalances']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDUkopeningbalancesMutationOptions<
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

export function getEmployeesEmployeeIDLeaveLeaveIDQueryKey(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Leave']>[0],
) {
  return ['Employees', '/Employees/{EmployeeID}/Leave/{LeaveID}', params, params2] as const
}

export function getEmployeesEmployeeIDLeaveLeaveIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Leave']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDLeaveLeaveIDQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDLeaveLeaveIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .Leave(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDLeaveLeaveID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Leave']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeaveLeaveIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDLeaveLeaveIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDLeaveLeaveID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Leave']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeaveLeaveIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDLeaveLeaveIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function getEmployeesEmployeeIDStatutoryLeaveBalanceQueryKey(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Employees', '/Employees/{EmployeeID}/StatutoryLeaveBalance', params, keyArgs] as const
}

export function getEmployeesEmployeeIDStatutoryLeaveBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDStatutoryLeaveBalanceQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDStatutoryLeaveBalanceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .StatutoryLeaveBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDStatutoryLeaveBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDStatutoryLeaveBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDStatutoryLeaveBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDStatutoryLeaveBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDStatutoryLeaveBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['StatutoryLeaveBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDStatutoryLeaveBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatutoryLeavesSummaryEmployeeIDQueryKey(
  params: Parameters<typeof client.StatutoryLeaves.Summary>[0],
  options?: Parameters<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StatutoryLeaves', '/StatutoryLeaves/Summary/{EmployeeID}', params, keyArgs] as const
}

export function getStatutoryLeavesSummaryEmployeeIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StatutoryLeaves.Summary>[0],
  options?: Parameters<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatutoryLeavesSummaryEmployeeIDQueryKey>
  >({
    queryKey: getStatutoryLeavesSummaryEmployeeIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StatutoryLeaves.Summary(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatutoryLeavesSummaryEmployeeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StatutoryLeaves.Summary>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatutoryLeavesSummaryEmployeeIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatutoryLeavesSummaryEmployeeIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatutoryLeavesSummaryEmployeeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StatutoryLeaves.Summary>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatutoryLeavesSummaryEmployeeIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StatutoryLeaves.Summary>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatutoryLeavesSummaryEmployeeIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostStatutoryLeavesSickMutationKey() {
  return ['StatutoryLeaves', '/StatutoryLeaves/Sick', 'POST'] as const
}

export function getPostStatutoryLeavesSickMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StatutoryLeaves.Sick.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StatutoryLeaves.Sick.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StatutoryLeaves.Sick.post>[0]
      options?: Parameters<typeof client.StatutoryLeaves.Sick.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatutoryLeavesSickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StatutoryLeaves.Sick.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatutoryLeavesSick<
  TError = Exclude<Awaited<ReturnType<typeof client.StatutoryLeaves.Sick.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.StatutoryLeaves.Sick.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.StatutoryLeaves.Sick.post>[0]
          options?: Parameters<typeof client.StatutoryLeaves.Sick.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStatutoryLeavesSickMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatutoryLeavesSickStatutorySickLeaveIDQueryKey(
  params: Parameters<typeof client.StatutoryLeaves.Sick>[0],
) {
  return ['StatutoryLeaves', '/StatutoryLeaves/Sick/{StatutorySickLeaveID}', params] as const
}

export function getStatutoryLeavesSickStatutorySickLeaveIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StatutoryLeaves.Sick>[0],
  options?: Parameters<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatutoryLeavesSickStatutorySickLeaveIDQueryKey>
  >({
    queryKey: getStatutoryLeavesSickStatutorySickLeaveIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StatutoryLeaves.Sick(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatutoryLeavesSickStatutorySickLeaveID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StatutoryLeaves.Sick>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatutoryLeavesSickStatutorySickLeaveIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatutoryLeavesSickStatutorySickLeaveIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatutoryLeavesSickStatutorySickLeaveID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StatutoryLeaves.Sick>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatutoryLeavesSickStatutorySickLeaveIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StatutoryLeaves.Sick>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatutoryLeavesSickStatutorySickLeaveIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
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
  return ['Employees', '/Employees/{EmployeeID}/PayTemplates/earnings', 'POST'] as const
}

export function getPostEmployeesEmployeeIDPayTemplatesEarningsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['earnings']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.Employees>['PayTemplates']['earnings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDPayTemplatesEarningsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Employees(params)
        .PayTemplates.earnings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDPayTemplatesEarnings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']['post']>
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
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.Employees>['PayTemplates']['earnings']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.Employees>['PayTemplates']['earnings']['post']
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
    '/Employees/{EmployeeID}/PayTemplates/earnings/{PayTemplateEarningID}',
    'PUT',
  ] as const
}

export function getPutEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Employees(params)
        .PayTemplates.earnings(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['put']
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
    '/Employees/{EmployeeID}/PayTemplates/earnings/{PayTemplateEarningID}',
    'DELETE',
  ] as const
}

export function getDeleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Employees(params)
        .PayTemplates.earnings(params2)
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
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['earnings']>['delete']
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

export function getPostEmployeesEmployeeIDPaytemplateearningsMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/paytemplateearnings', 'POST'] as const
}

export function getPostEmployeesEmployeeIDPaytemplateearningsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['paytemplateearnings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['paytemplateearnings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['paytemplateearnings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['paytemplateearnings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDPaytemplateearningsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).paytemplateearnings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDPaytemplateearnings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['paytemplateearnings']['post']>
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
          Awaited<ReturnType<ReturnType<typeof client.Employees>['paytemplateearnings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['paytemplateearnings']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.Employees>['paytemplateearnings']['post']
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
  const mutationDefaults = getPostEmployeesEmployeeIDPaytemplateearningsMutationOptions<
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

export function getBenefitsQueryKey(options?: Parameters<typeof client.Benefits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Benefits', '/Benefits', keyArgs] as const
}

export function getBenefitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Benefits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Benefits.get>>['error'], null>,
>(options?: Parameters<typeof client.Benefits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Benefits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBenefitsQueryKey>
  >({
    queryKey: getBenefitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Benefits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenefits<
  TData = Extract<Awaited<ReturnType<typeof client.Benefits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Benefits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Benefits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBenefitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Benefits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenefitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenefits<
  TData = Extract<Awaited<ReturnType<typeof client.Benefits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Benefits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Benefits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBenefitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Benefits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenefitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBenefitsMutationKey() {
  return ['Benefits', '/Benefits', 'POST'] as const
}

export function getPostBenefitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Benefits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Benefits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Benefits.post>[0]
      options?: Parameters<typeof client.Benefits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBenefitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Benefits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBenefits<
  TError = Exclude<Awaited<ReturnType<typeof client.Benefits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Benefits.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Benefits.post>[0]
          options?: Parameters<typeof client.Benefits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBenefitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBenefitsIdQueryKey(params: Parameters<typeof client.Benefits>[0]) {
  return ['Benefits', '/Benefits/{id}', params] as const
}

export function getBenefitsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Benefits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Benefits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Benefits>[0],
  options?: Parameters<ReturnType<typeof client.Benefits>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Benefits>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBenefitsIdQueryKey>
  >({
    queryKey: getBenefitsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Benefits(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBenefitsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Benefits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Benefits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Benefits>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Benefits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenefitsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Benefits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenefitsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenefitsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Benefits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Benefits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Benefits>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Benefits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenefitsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Benefits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenefitsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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

export function getEarningsOrdersQueryKey(
  options?: Parameters<typeof client.EarningsOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['EarningsOrders', '/EarningsOrders', keyArgs] as const
}

export function getEarningsOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.EarningsOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarningsOrders.get>>['error'], null>,
>(options?: Parameters<typeof client.EarningsOrders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.EarningsOrders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEarningsOrdersQueryKey>
  >({
    queryKey: getEarningsOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.EarningsOrders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEarningsOrders<
  TData = Extract<Awaited<ReturnType<typeof client.EarningsOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarningsOrders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.EarningsOrders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.EarningsOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEarningsOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEarningsOrders<
  TData = Extract<Awaited<ReturnType<typeof client.EarningsOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarningsOrders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.EarningsOrders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.EarningsOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEarningsOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEarningsOrdersIdQueryKey(params: Parameters<typeof client.EarningsOrders>[0]) {
  return ['EarningsOrders', '/EarningsOrders/{id}', params] as const
}

export function getEarningsOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.EarningsOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.EarningsOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.EarningsOrders>[0],
  options?: Parameters<ReturnType<typeof client.EarningsOrders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.EarningsOrders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEarningsOrdersIdQueryKey>
  >({
    queryKey: getEarningsOrdersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .EarningsOrders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEarningsOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.EarningsOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.EarningsOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.EarningsOrders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.EarningsOrders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.EarningsOrders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEarningsOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEarningsOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.EarningsOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.EarningsOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.EarningsOrders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.EarningsOrders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.EarningsOrders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEarningsOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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

export function getPayRunCalendarsPayRunCalendarIDQueryKey(
  params: Parameters<typeof client.PayRunCalendars>[0],
) {
  return ['PayRunCalendars', '/PayRunCalendars/{PayRunCalendarID}', params] as const
}

export function getPayRunCalendarsPayRunCalendarIDQueryOptions<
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
    ReturnType<typeof getPayRunCalendarsPayRunCalendarIDQueryKey>
  >({
    queryKey: getPayRunCalendarsPayRunCalendarIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PayRunCalendars(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePayRunCalendarsPayRunCalendarID<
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
        ReturnType<typeof getPayRunCalendarsPayRunCalendarIDQueryKey>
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
      ...getPayRunCalendarsPayRunCalendarIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePayRunCalendarsPayRunCalendarID<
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
        ReturnType<typeof getPayRunCalendarsPayRunCalendarIDQueryKey>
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
      ...getPayRunCalendarsPayRunCalendarIDQueryOptions<TData, TError>(params, clientOptions),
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

export function getPayslipsQueryKey(options: Parameters<typeof client.Payslips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Payslips', '/Payslips', keyArgs] as const
}

export function getPayslipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Payslips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Payslips.get>>['error'], null>,
>(options: Parameters<typeof client.Payslips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Payslips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPayslipsQueryKey>
  >({
    queryKey: getPayslipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Payslips.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePayslips<
  TData = Extract<Awaited<ReturnType<typeof client.Payslips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Payslips.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Payslips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayslipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Payslips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPayslipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayslips<
  TData = Extract<Awaited<ReturnType<typeof client.Payslips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Payslips.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Payslips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayslipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Payslips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPayslipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPayslipsPayslipIDQueryKey(params: Parameters<typeof client.Payslips>[0]) {
  return ['Payslips', '/Payslips/{PayslipID}', params] as const
}

export function getPayslipsPayslipIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payslips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payslips>[0],
  options?: Parameters<ReturnType<typeof client.Payslips>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Payslips>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPayslipsPayslipIDQueryKey>
  >({
    queryKey: getPayslipsPayslipIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Payslips(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePayslipsPayslipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payslips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payslips>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Payslips>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayslipsPayslipIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Payslips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPayslipsPayslipIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayslipsPayslipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payslips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payslips>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Payslips>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayslipsPayslipIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Payslips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPayslipsPayslipIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
  return ['Settings', '/Settings/trackingCategories'] as const
}

export function getSettingsTrackingCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Settings.trackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Settings.trackingCategories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Settings.trackingCategories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Settings.trackingCategories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsTrackingCategoriesQueryKey>
  >({
    queryKey: getSettingsTrackingCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Settings.trackingCategories.get({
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
    Awaited<ReturnType<typeof client.Settings.trackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Settings.trackingCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Settings.trackingCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTrackingCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.trackingCategories.get>[0]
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
    Awaited<ReturnType<typeof client.Settings.trackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Settings.trackingCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Settings.trackingCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTrackingCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.trackingCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsTrackingCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
