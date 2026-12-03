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

export function getEmployeesQueryOptions(options?: Parameters<typeof client.Employees.get>[0]) {
  return {
    queryKey: getEmployeesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Employees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
          ReturnType<typeof getEmployeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmployeesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Employees.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Employees.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Employees.post>[0]
            options?: Parameters<typeof client.Employees.post>[1]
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

export function getEmployeesEmployeeIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
) {
  return ['Employees', '/Employees/{EmployeeID}', toValue(params)] as const
}

export function getEmployeesEmployeeIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmployeesEmployeeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client.Employees(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmployeesEmployeeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client.Employees(toValue(params)).Employment.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getEmployeesEmployeeIDTaxQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
) {
  return ['Employees', '/Employees/{EmployeeID}/Tax', toValue(params)] as const
}

export function getEmployeesEmployeeIDTaxQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['Tax']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDTaxQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .Tax.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDTaxQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDTaxQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .Tax.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client.Employees(toValue(params)).Tax.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
) {
  return ['Employees', '/Employees/{EmployeeID}/OpeningBalances', toValue(params)] as const
}

export function getEmployeesEmployeeIDOpeningBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['OpeningBalances']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDOpeningBalancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .OpeningBalances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDOpeningBalancesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDOpeningBalancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .OpeningBalances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client
        .Employees(toValue(params))
        .OpeningBalances.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
) {
  return ['Employees', '/Employees/{EmployeeID}/Leave', toValue(params)] as const
}

export function getEmployeesEmployeeIDLeaveQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['Leave']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDLeaveQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .Leave.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDLeaveQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDLeaveQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .Leave.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client.Employees(toValue(params)).Leave.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['Leave']>[0]>,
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
      const { data, error } = await client
        .Employees(toValue(params))
        .Leave(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['Leave']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['Leave']>[0]>,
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
      const { data, error } = await client
        .Employees(toValue(params))
        .Leave(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['Leave']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
) {
  return ['Employees', '/Employees/{EmployeeID}/LeaveBalances', toValue(params)] as const
}

export function getEmployeesEmployeeIDLeaveBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['LeaveBalances']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDLeaveBalancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .LeaveBalances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDLeaveBalancesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDLeaveBalancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .LeaveBalances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmployeesEmployeeIDLeavePeriodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['LeavePeriods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Employees', '/Employees/{EmployeeID}/LeavePeriods', toValue(params), keyArgs] as const
}

export function getEmployeesEmployeeIDLeavePeriodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['LeavePeriods']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDLeavePeriodsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .LeavePeriods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDLeavePeriodsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDLeavePeriodsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .LeavePeriods.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client.Employees(toValue(params)).LeaveSetup.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
) {
  return ['Employees', '/Employees/{EmployeeID}/LeaveTypes', toValue(params)] as const
}

export function getEmployeesEmployeeIDLeaveTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['LeaveTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDLeaveTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .LeaveTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDLeaveTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDLeaveTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .LeaveTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client.Employees(toValue(params)).LeaveTypes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
) {
  return ['Employees', '/Employees/{EmployeeID}/PaymentMethods', toValue(params)] as const
}

export function getEmployeesEmployeeIDPaymentMethodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['PaymentMethods']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDPaymentMethodsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .PaymentMethods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDPaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDPaymentMethodsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .PaymentMethods.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client
        .Employees(toValue(params))
        .PaymentMethods.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
) {
  return ['Employees', '/Employees/{EmployeeID}/PayTemplates', toValue(params)] as const
}

export function getEmployeesEmployeeIDPayTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDPayTemplatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .PayTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDPayTemplatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDPayTemplatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .PayTemplates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
        .Employees(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>[0]
  >,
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
        .Employees(toValue(params))
        .PayTemplates.Earnings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>[0]
  >,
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
        .Employees(toValue(params))
        .PayTemplates.Earnings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.Employees>['PayTemplates']['Earnings']
                >['delete']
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client
        .Employees(toValue(params))
        .PayTemplateEarnings.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDeductionsQueryOptions(options?: Parameters<typeof client.Deductions.get>[0]) {
  return {
    queryKey: getDeductionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Deductions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeductions<
  TData = Extract<Awaited<ReturnType<typeof client.Deductions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Deductions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Deductions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Deductions.get>>, { error: null }>['data'],
          ReturnType<typeof getDeductionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Deductions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeductionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Deductions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Deductions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Deductions.post>[0]
            options?: Parameters<typeof client.Deductions.post>[1]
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

export function getDeductionsDeductionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Deductions>[0]>,
) {
  return ['Deductions', '/Deductions/{deductionId}', toValue(params)] as const
}

export function getDeductionsDeductionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Deductions>[0]>,
  options?: Parameters<ReturnType<typeof client.Deductions>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeductionsDeductionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Deductions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDeductionsDeductionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Deductions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeductionsDeductionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDeductionsDeductionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Deductions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getStatutoryDeductionsQueryOptions(
  options?: Parameters<typeof client.StatutoryDeductions.get>[0],
) {
  return {
    queryKey: getStatutoryDeductionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StatutoryDeductions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.StatutoryDeductions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.StatutoryDeductions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatutoryDeductionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.StatutoryDeductions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatutoryDeductionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StatutoryDeductions.get({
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

export function getStatutoryDeductionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StatutoryDeductions>[0]>,
) {
  return ['StatutoryDeductions', '/StatutoryDeductions/{id}', toValue(params)] as const
}

export function getStatutoryDeductionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StatutoryDeductions>[0]>,
  options?: Parameters<ReturnType<typeof client.StatutoryDeductions>['get']>[0],
) {
  return {
    queryKey: computed(() => getStatutoryDeductionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StatutoryDeductions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.StatutoryDeductions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatutoryDeductionsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStatutoryDeductionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StatutoryDeductions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getSuperannuationsQueryOptions(
  options?: Parameters<typeof client.Superannuations.get>[0],
) {
  return {
    queryKey: getSuperannuationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Superannuations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSuperannuations<
  TData = Extract<Awaited<ReturnType<typeof client.Superannuations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Superannuations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Superannuations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Superannuations.get>>, { error: null }>['data'],
          ReturnType<typeof getSuperannuationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Superannuations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuperannuationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Superannuations.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Superannuations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Superannuations.post>[0]
            options?: Parameters<typeof client.Superannuations.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.Superannuations>[0]>,
) {
  return ['Superannuations', '/Superannuations/{SuperannuationID}', toValue(params)] as const
}

export function getSuperannuationsSuperannuationIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Superannuations>[0]>,
  options?: Parameters<ReturnType<typeof client.Superannuations>['get']>[0],
) {
  return {
    queryKey: computed(() => getSuperannuationsSuperannuationIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Superannuations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Superannuations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuperannuationsSuperannuationIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSuperannuationsSuperannuationIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Superannuations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEarningsRatesQueryKey(options?: Parameters<typeof client.EarningsRates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['EarningsRates', '/EarningsRates', keyArgs] as const
}

export function getEarningsRatesQueryOptions(
  options?: Parameters<typeof client.EarningsRates.get>[0],
) {
  return {
    queryKey: getEarningsRatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.EarningsRates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEarningsRates<
  TData = Extract<Awaited<ReturnType<typeof client.EarningsRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarningsRates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.EarningsRates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.EarningsRates.get>>, { error: null }>['data'],
          ReturnType<typeof getEarningsRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.EarningsRates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEarningsRatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.EarningsRates.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.EarningsRates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.EarningsRates.post>[0]
            options?: Parameters<typeof client.EarningsRates.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.EarningsRates>[0]>,
) {
  return ['EarningsRates', '/EarningsRates/{EarningsRateID}', toValue(params)] as const
}

export function getEarningsRatesEarningsRateIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.EarningsRates>[0]>,
  options?: Parameters<ReturnType<typeof client.EarningsRates>['get']>[0],
) {
  return {
    queryKey: computed(() => getEarningsRatesEarningsRateIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .EarningsRates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.EarningsRates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEarningsRatesEarningsRateIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEarningsRatesEarningsRateIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .EarningsRates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLeaveTypesQueryKey(options?: Parameters<typeof client.LeaveTypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LeaveTypes', '/LeaveTypes', keyArgs] as const
}

export function getLeaveTypesQueryOptions(options?: Parameters<typeof client.LeaveTypes.get>[0]) {
  return {
    queryKey: getLeaveTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LeaveTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLeaveTypes<
  TData = Extract<Awaited<ReturnType<typeof client.LeaveTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.LeaveTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.LeaveTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getLeaveTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LeaveTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLeaveTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LeaveTypes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.LeaveTypes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.LeaveTypes.post>[0]
            options?: Parameters<typeof client.LeaveTypes.post>[1]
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

export function getLeaveTypesLeaveTypeIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.LeaveTypes>[0]>,
) {
  return ['LeaveTypes', '/LeaveTypes/{LeaveTypeID}', toValue(params)] as const
}

export function getLeaveTypesLeaveTypeIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LeaveTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.LeaveTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaveTypesLeaveTypeIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .LeaveTypes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLeaveTypesLeaveTypeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LeaveTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaveTypesLeaveTypeIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLeaveTypesLeaveTypeIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .LeaveTypes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getReimbursementsQueryOptions(
  options?: Parameters<typeof client.Reimbursements.get>[0],
) {
  return {
    queryKey: getReimbursementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Reimbursements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReimbursements<
  TData = Extract<Awaited<ReturnType<typeof client.Reimbursements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reimbursements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Reimbursements.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Reimbursements.get>>, { error: null }>['data'],
          ReturnType<typeof getReimbursementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reimbursements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReimbursementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Reimbursements.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Reimbursements.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Reimbursements.post>[0]
            options?: Parameters<typeof client.Reimbursements.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.Reimbursements>[0]>,
) {
  return ['Reimbursements', '/Reimbursements/{ReimbursementID}', toValue(params)] as const
}

export function getReimbursementsReimbursementIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Reimbursements>[0]>,
  options?: Parameters<ReturnType<typeof client.Reimbursements>['get']>[0],
) {
  return {
    queryKey: computed(() => getReimbursementsReimbursementIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Reimbursements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Reimbursements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReimbursementsReimbursementIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReimbursementsReimbursementIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Reimbursements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTimesheetsQueryKey(options?: Parameters<typeof client.Timesheets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Timesheets', '/Timesheets', keyArgs] as const
}

export function getTimesheetsQueryOptions(options?: Parameters<typeof client.Timesheets.get>[0]) {
  return {
    queryKey: getTimesheetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Timesheets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimesheets<
  TData = Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
          ReturnType<typeof getTimesheetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Timesheets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimesheetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Timesheets.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Timesheets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Timesheets.post>[0]
            options?: Parameters<typeof client.Timesheets.post>[1]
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

export function getTimesheetsTimesheetIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
) {
  return ['Timesheets', '/Timesheets/{TimesheetID}', toValue(params)] as const
}

export function getTimesheetsTimesheetIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  options?: Parameters<ReturnType<typeof client.Timesheets>['get']>[0],
) {
  return {
    queryKey: computed(() => getTimesheetsTimesheetIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Timesheets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTimesheetsTimesheetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimesheetsTimesheetIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTimesheetsTimesheetIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Timesheets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>) {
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
      const { data, error } = await client.Timesheets(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>) {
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
      const { data, error } = await client.Timesheets(toValue(params)).Lines.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>) {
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
      const { data, error } = await client.Timesheets(toValue(params)).Approve.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>) {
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
      const { data, error } = await client
        .Timesheets(toValue(params))
        .RevertToDraft.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0]>,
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
      const { data, error } = await client
        .Timesheets(toValue(params))
        .Lines(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0]>,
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
      const { data, error } = await client
        .Timesheets(toValue(params))
        .Lines(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']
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

export function getPayRunCalendarsQueryOptions(
  options?: Parameters<typeof client.PayRunCalendars.get>[0],
) {
  return {
    queryKey: getPayRunCalendarsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.PayRunCalendars.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePayRunCalendars<
  TData = Extract<Awaited<ReturnType<typeof client.PayRunCalendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayRunCalendars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.PayRunCalendars.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.PayRunCalendars.get>>, { error: null }>['data'],
          ReturnType<typeof getPayRunCalendarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayRunCalendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPayRunCalendarsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.PayRunCalendars.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.PayRunCalendars.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.PayRunCalendars.post>[0]
            options?: Parameters<typeof client.PayRunCalendars.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.PayRunCalendars>[0]>,
) {
  return ['PayRunCalendars', '/PayRunCalendars/{PayrollCalendarID}', toValue(params)] as const
}

export function getPayRunCalendarsPayrollCalendarIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PayRunCalendars>[0]>,
  options?: Parameters<ReturnType<typeof client.PayRunCalendars>['get']>[0],
) {
  return {
    queryKey: computed(() => getPayRunCalendarsPayrollCalendarIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PayRunCalendars(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PayRunCalendars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPayRunCalendarsPayrollCalendarIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPayRunCalendarsPayrollCalendarIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PayRunCalendars(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmployeesEmployeeIDSalaryAndWagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Employees', '/Employees/{EmployeeID}/SalaryAndWages', toValue(params), keyArgs] as const
}

export function getEmployeesEmployeeIDSalaryAndWagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDSalaryAndWagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .SalaryAndWages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDSalaryAndWagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDSalaryAndWagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .SalaryAndWages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client
        .Employees(toValue(params))
        .SalaryAndWages.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0]>,
) {
  return [
    'Employees',
    '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        .SalaryAndWages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          .SalaryAndWages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0]>,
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
        .Employees(toValue(params))
        .SalaryAndWages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0]>,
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
        .Employees(toValue(params))
        .SalaryAndWages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['delete']
              >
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
        { mutationFn?: unknown }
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

export function getPayRunsQueryOptions(options?: Parameters<typeof client.PayRuns.get>[0]) {
  return {
    queryKey: getPayRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.PayRuns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePayRuns<
  TData = Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
          ReturnType<typeof getPayRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPayRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.PayRuns.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.PayRuns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.PayRuns.post>[0]
            options?: Parameters<typeof client.PayRuns.post>[1]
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

export function getPayRunsPayRunIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.PayRuns>[0]>,
) {
  return ['PayRuns', '/PayRuns/{PayRunID}', toValue(params)] as const
}

export function getPayRunsPayRunIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PayRuns>[0]>,
  options?: Parameters<ReturnType<typeof client.PayRuns>['get']>[0],
) {
  return {
    queryKey: computed(() => getPayRunsPayRunIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PayRuns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePayRunsPayRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.PayRuns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPayRunsPayRunIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PayRuns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPayRunsPayRunIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PayRuns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPaySlipsQueryKey(options: Parameters<typeof client.PaySlips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PaySlips', '/PaySlips', keyArgs] as const
}

export function getPaySlipsQueryOptions(options: Parameters<typeof client.PaySlips.get>[0]) {
  return {
    queryKey: getPaySlipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.PaySlips.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaySlips<
  TData = Extract<Awaited<ReturnType<typeof client.PaySlips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PaySlips.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.PaySlips.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.PaySlips.get>>, { error: null }>['data'],
          ReturnType<typeof getPaySlipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.PaySlips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaySlipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.PaySlips.get({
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

export function getPaySlipsPaySlipIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.PaySlips>[0]>,
) {
  return ['PaySlips', '/PaySlips/{PaySlipID}', toValue(params)] as const
}

export function getPaySlipsPaySlipIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PaySlips>[0]>,
  options?: Parameters<ReturnType<typeof client.PaySlips>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaySlipsPaySlipIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PaySlips(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaySlipsPaySlipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.PaySlips>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaySlipsPaySlipIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PaySlips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaySlipsPaySlipIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PaySlips(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPaySlipsPaySlipIDMutationKey() {
  return ['PaySlips', '/PaySlips/{PaySlipID}', 'PUT'] as const
}

export function getPutPaySlipsPaySlipIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PaySlips>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.PaySlips>[0]>) {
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
      const { data, error } = await client.PaySlips(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPaySlipsPaySlipID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PaySlips>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.PaySlips>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsQueryOptions(options?: Parameters<typeof client.Settings.get>[0]) {
  return {
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettings<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Settings.get({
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

export function getSettingsTrackingCategoriesQueryKey() {
  return ['Settings', '/Settings/TrackingCategories'] as const
}

export function getSettingsTrackingCategoriesQueryOptions(
  options?: Parameters<typeof client.Settings.TrackingCategories.get>[0],
) {
  return {
    queryKey: getSettingsTrackingCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Settings.TrackingCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsTrackingCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.TrackingCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsTrackingCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Settings.TrackingCategories.get({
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

export function getEmployeesEmployeeIDWorkingPatternsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
) {
  return ['Employees', '/Employees/{EmployeeID}/Working-Patterns', toValue(params)] as const
}

export function getEmployeesEmployeeIDWorkingPatternsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesEmployeeIDWorkingPatternsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        ['Working-Patterns'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDWorkingPatternsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEmployeesEmployeeIDWorkingPatternsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          ['Working-Patterns'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client
        .Employees(toValue(params))
        ['Working-Patterns'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0]>,
) {
  return [
    'Employees',
    '/Employees/{EmployeeID}/Working-Patterns/{EmployeeWorkingPatternID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Employees(toValue(params))
        ['Working-Patterns'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Employees(toValue(params))
          ['Working-Patterns'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0]>,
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
        .Employees(toValue(params))
        ['Working-Patterns'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
