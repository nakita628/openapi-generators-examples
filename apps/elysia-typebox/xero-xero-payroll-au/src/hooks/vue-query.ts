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

export function getPostEmployeesEmployeeIDMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}', 'POST'] as const
}

export function getPostEmployeesEmployeeIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>) {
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
      const { data, error } = await client.Employees(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getLeaveApplicationsQueryOptions(
  options?: Parameters<typeof client.LeaveApplications.get>[0],
) {
  return {
    queryKey: getLeaveApplicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LeaveApplications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LeaveApplications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LeaveApplications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaveApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LeaveApplications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLeaveApplicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LeaveApplications.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LeaveApplications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.LeaveApplications.post>[0]
            options?: Parameters<typeof client.LeaveApplications.post>[1]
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

export function getLeaveApplicationsV2QueryOptions(
  options?: Parameters<typeof client.LeaveApplications.v2.get>[0],
) {
  return {
    queryKey: getLeaveApplicationsV2QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LeaveApplications.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaveApplicationsV2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LeaveApplications.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLeaveApplicationsV2QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LeaveApplications.v2.get({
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

export function getLeaveApplicationsLeaveApplicationIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.LeaveApplications>[0]>,
) {
  return ['LeaveApplications', '/LeaveApplications/{LeaveApplicationID}', toValue(params)] as const
}

export function getLeaveApplicationsLeaveApplicationIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LeaveApplications>[0]>,
  options?: Parameters<ReturnType<typeof client.LeaveApplications>['get']>[0],
) {
  return {
    queryKey: computed(() => getLeaveApplicationsLeaveApplicationIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .LeaveApplications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.LeaveApplications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeaveApplicationsLeaveApplicationIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLeaveApplicationsLeaveApplicationIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .LeaveApplications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.LeaveApplications>[0]>) {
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
      const { data, error } = await client.LeaveApplications(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.LeaveApplications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.LeaveApplications>[0]>) {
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
      const { data, error } = await client
        .LeaveApplications(toValue(params))
        .approve.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.LeaveApplications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.LeaveApplications>[0]>) {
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
      const { data, error } = await client
        .LeaveApplications(toValue(params))
        .reject.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.LeaveApplications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPayItemsQueryOptions(options?: Parameters<typeof client.PayItems.get>[0]) {
  return {
    queryKey: getPayItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.PayItems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePayItems<
  TData = Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayItems.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
          ReturnType<typeof getPayItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayItems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPayItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.PayItems.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.PayItems.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.PayItems.post>[0]
            options?: Parameters<typeof client.PayItems.post>[1]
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

export function getPayrollCalendarsQueryOptions(
  options?: Parameters<typeof client.PayrollCalendars.get>[0],
) {
  return {
    queryKey: getPayrollCalendarsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.PayrollCalendars.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePayrollCalendars<
  TData = Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayrollCalendars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
          ReturnType<typeof getPayrollCalendarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayrollCalendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPayrollCalendarsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.PayrollCalendars.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.PayrollCalendars.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.PayrollCalendars.post>[0]
            options?: Parameters<typeof client.PayrollCalendars.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.PayrollCalendars>[0]>,
) {
  return ['PayrollCalendars', '/PayrollCalendars/{PayrollCalendarID}', toValue(params)] as const
}

export function getPayrollCalendarsPayrollCalendarIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.PayrollCalendars>[0]>,
  options?: Parameters<ReturnType<typeof client.PayrollCalendars>['get']>[0],
) {
  return {
    queryKey: computed(() => getPayrollCalendarsPayrollCalendarIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .PayrollCalendars(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.PayrollCalendars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPayrollCalendarsPayrollCalendarIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPayrollCalendarsPayrollCalendarIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .PayrollCalendars(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getPostPayRunsPayRunIDMutationKey() {
  return ['PayRuns', '/PayRuns/{PayRunID}', 'POST'] as const
}

export function getPostPayRunsPayRunIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.PayRuns>[0]>) {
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
      const { data, error } = await client.PayRuns(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayRunsPayRunID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.PayRuns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPayslipPayslipIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Payslip>[0]>,
) {
  return ['Payslip', '/Payslip/{PayslipID}', toValue(params)] as const
}

export function getPayslipPayslipIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Payslip>[0]>,
  options?: Parameters<ReturnType<typeof client.Payslip>['get']>[0],
) {
  return {
    queryKey: computed(() => getPayslipPayslipIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Payslip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePayslipPayslipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Payslip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPayslipPayslipIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Payslip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPayslipPayslipIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Payslip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPayslipPayslipIDMutationKey() {
  return ['Payslip', '/Payslip/{PayslipID}', 'POST'] as const
}

export function getPostPayslipPayslipIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Payslip>[0]>) {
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
      const { data, error } = await client.Payslip(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayslipPayslipID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Payslip>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSuperfundsQueryKey(options?: Parameters<typeof client.Superfunds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Superfunds', '/Superfunds', keyArgs] as const
}

export function getSuperfundsQueryOptions(options?: Parameters<typeof client.Superfunds.get>[0]) {
  return {
    queryKey: getSuperfundsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Superfunds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSuperfunds<
  TData = Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Superfunds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
          ReturnType<typeof getSuperfundsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Superfunds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuperfundsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Superfunds.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Superfunds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Superfunds.post>[0]
            options?: Parameters<typeof client.Superfunds.post>[1]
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

export function getSuperfundsSuperFundIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Superfunds>[0]>,
) {
  return ['Superfunds', '/Superfunds/{SuperFundID}', toValue(params)] as const
}

export function getSuperfundsSuperFundIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Superfunds>[0]>,
  options?: Parameters<ReturnType<typeof client.Superfunds>['get']>[0],
) {
  return {
    queryKey: computed(() => getSuperfundsSuperFundIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Superfunds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSuperfundsSuperFundID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Superfunds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuperfundsSuperFundIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSuperfundsSuperFundIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Superfunds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Superfunds>[0]>) {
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
      const { data, error } = await client.Superfunds(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Superfunds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSuperfundProductsQueryOptions(
  options?: Parameters<typeof client.SuperfundProducts.get>[0],
) {
  return {
    queryKey: getSuperfundProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.SuperfundProducts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.SuperfundProducts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.SuperfundProducts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuperfundProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.SuperfundProducts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuperfundProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.SuperfundProducts.get({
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

export function getPostTimesheetsTimesheetIDMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}', 'POST'] as const
}

export function getPostTimesheetsTimesheetIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>) {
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
      const { data, error } = await client.Timesheets(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Timesheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
