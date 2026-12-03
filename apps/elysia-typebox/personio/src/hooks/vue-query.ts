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

export function getCompanyKey() {
  return ['company'] as const
}

export function getCompanyEmployeesQueryKey(
  options?: Parameters<typeof client.company.employees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/employees', keyArgs] as const
}

export function getCompanyEmployeesQueryOptions(
  options?: Parameters<typeof client.company.employees.get>[0],
) {
  return {
    queryKey: getCompanyEmployeesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company.employees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyEmployees<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.employees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.employees.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.company.employees.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyEmployeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyEmployeesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company.employees.get({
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

export function getPostCompanyEmployeesMutationKey() {
  return ['company', '/company/employees', 'POST'] as const
}

export function getPostCompanyEmployeesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.company.employees.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.company.employees.post>[0]
      options?: Parameters<typeof client.company.employees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompanyEmployeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company.employees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompanyEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.employees.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.company.employees.post>[0]
            options?: Parameters<typeof client.company.employees.post>[1]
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
  const mutationDefaults = getPostCompanyEmployeesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCompanyEmployeesEmployeeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
) {
  return ['company', '/company/employees/{employee_id}', toValue(params)] as const
}

export function getCompanyEmployeesEmployeeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
  options?: Parameters<ReturnType<typeof client.company.employees>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompanyEmployeesEmployeeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company
        .employees(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyEmployeesEmployeeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.company.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompanyEmployeesEmployeeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company
          .employees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchCompanyEmployeesEmployeeIdMutationKey() {
  return ['company', '/company/employees/{employee_id}', 'PATCH'] as const
}

export function getPatchCompanyEmployeesEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.company.employees>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.company.employees>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.company.employees>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompanyEmployeesEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company.employees(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompanyEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.company.employees>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.company.employees>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.company.employees>['patch']>[1]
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
  const mutationDefaults = getPatchCompanyEmployeesEmployeeIdMutationOptions<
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

export function getCompanyEmployeesEmployeeIdAbsencesBalanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
) {
  return ['company', '/company/employees/{employee_id}/absences/balance', toValue(params)] as const
}

export function getCompanyEmployeesEmployeeIdAbsencesBalanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
  options?: Parameters<
    ReturnType<typeof client.company.employees>['absences']['balance']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompanyEmployeesEmployeeIdAbsencesBalanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company
        .employees(toValue(params))
        .absences.balance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyEmployeesEmployeeIdAbsencesBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['absences']['balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.company.employees>['absences']['balance']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.company.employees>['absences']['balance']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.company.employees>['absences']['balance']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyEmployeesEmployeeIdAbsencesBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.company.employees>['absences']['balance']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompanyEmployeesEmployeeIdAbsencesBalanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company
          .employees(toValue(params))
          .absences.balance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompanyEmployeesCustomAttributesQueryKey() {
  return ['company', '/company/employees/custom-attributes'] as const
}

export function getCompanyEmployeesCustomAttributesQueryOptions(
  options?: Parameters<(typeof client.company.employees)['custom-attributes']['get']>[0],
) {
  return {
    queryKey: getCompanyEmployeesCustomAttributesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company.employees['custom-attributes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyEmployeesCustomAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyEmployeesCustomAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company.employees)['custom-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyEmployeesCustomAttributesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company.employees['custom-attributes'].get({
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

export function getCompanyEmployeesAttributesQueryKey() {
  return ['company', '/company/employees/attributes'] as const
}

export function getCompanyEmployeesAttributesQueryOptions(
  options?: Parameters<typeof client.company.employees.attributes.get>[0],
) {
  return {
    queryKey: getCompanyEmployeesAttributesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company.employees.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyEmployeesAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.employees.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.company.employees.attributes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.employees.attributes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.company.employees.attributes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyEmployeesAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.employees.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyEmployeesAttributesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company.employees.attributes.get({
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

export function getCompanyEmployeesEmployeeIdProfilePictureWidthQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.company.employees>['profile-picture']>[0]
  >,
) {
  return [
    'company',
    '/company/employees/{employee_id}/profile-picture/{width}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompanyEmployeesEmployeeIdProfilePictureWidthQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.company.employees>['profile-picture']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompanyEmployeesEmployeeIdProfilePictureWidthQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company
        .employees(toValue(params))
        ['profile-picture'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyEmployeesEmployeeIdProfilePictureWidth<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.company.employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.company.employees>['profile-picture']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyEmployeesEmployeeIdProfilePictureWidthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompanyEmployeesEmployeeIdProfilePictureWidthQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company
          .employees(toValue(params))
          ['profile-picture'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompanyAttendancesQueryKey(
  options: Parameters<typeof client.company.attendances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/attendances', keyArgs] as const
}

export function getCompanyAttendancesQueryOptions(
  options: Parameters<typeof client.company.attendances.get>[0],
) {
  return {
    queryKey: getCompanyAttendancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company.attendances.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyAttendances<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.attendances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.attendances.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.company.attendances.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyAttendancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.company.attendances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyAttendancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company.attendances.get({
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

export function getPostCompanyAttendancesMutationKey() {
  return ['company', '/company/attendances', 'POST'] as const
}

export function getPostCompanyAttendancesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.company.attendances.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.company.attendances.post>[0]
      options?: Parameters<typeof client.company.attendances.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompanyAttendancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company.attendances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompanyAttendances<
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.attendances.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.company.attendances.post>[0]
            options?: Parameters<typeof client.company.attendances.post>[1]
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
  const mutationDefaults = getPostCompanyAttendancesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCompanyAttendancesIdMutationKey() {
  return ['company', '/company/attendances/{id}', 'DELETE'] as const
}

export function getDeleteCompanyAttendancesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.company.attendances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.company.attendances>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompanyAttendancesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company
        .attendances(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompanyAttendancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.company.attendances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.company.attendances>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[1]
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
  const mutationDefaults = getDeleteCompanyAttendancesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCompanyAttendancesIdMutationKey() {
  return ['company', '/company/attendances/{id}', 'PATCH'] as const
}

export function getPatchCompanyAttendancesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.company.attendances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.company.attendances>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.company.attendances>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.company.attendances>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompanyAttendancesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company.attendances(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompanyAttendancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.company.attendances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.company.attendances>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.company.attendances>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.company.attendances>['patch']>[1]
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
  const mutationDefaults = getPatchCompanyAttendancesIdMutationOptions<TError, TOnMutateResult>(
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

export function getCompanyAttendancesProjectsQueryKey() {
  return ['company', '/company/attendances/projects'] as const
}

export function getCompanyAttendancesProjectsQueryOptions(
  options?: Parameters<typeof client.company.attendances.projects.get>[0],
) {
  return {
    queryKey: getCompanyAttendancesProjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company.attendances.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyAttendancesProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.attendances.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.company.attendances.projects.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.attendances.projects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.company.attendances.projects.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyAttendancesProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.attendances.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyAttendancesProjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company.attendances.projects.get({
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

export function getPostCompanyAttendancesProjectsMutationKey() {
  return ['company', '/company/attendances/projects', 'POST'] as const
}

export function getPostCompanyAttendancesProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.company.attendances.projects.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.company.attendances.projects.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.company.attendances.projects.post>[0]
      options?: Parameters<typeof client.company.attendances.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompanyAttendancesProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company.attendances.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompanyAttendancesProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.company.attendances.projects.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.attendances.projects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.company.attendances.projects.post>[0]
            options?: Parameters<typeof client.company.attendances.projects.post>[1]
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
  const mutationDefaults = getPostCompanyAttendancesProjectsMutationOptions<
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

export function getDeleteCompanyAttendancesProjectsIdMutationKey() {
  return ['company', '/company/attendances/projects/{id}', 'DELETE'] as const
}

export function getDeleteCompanyAttendancesProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.company.attendances.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.company.attendances.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.company.attendances.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompanyAttendancesProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company.attendances
        .projects(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompanyAttendancesProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.company.attendances.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.company.attendances.projects>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.company.attendances.projects>['delete']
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
  const mutationDefaults = getDeleteCompanyAttendancesProjectsIdMutationOptions<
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

export function getPatchCompanyAttendancesProjectsIdMutationKey() {
  return ['company', '/company/attendances/projects/{id}', 'PATCH'] as const
}

export function getPatchCompanyAttendancesProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.company.attendances.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.company.attendances.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.company.attendances.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompanyAttendancesProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company.attendances
        .projects(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompanyAttendancesProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.company.attendances.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.company.attendances.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.company.attendances.projects>['patch']>[1]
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
  const mutationDefaults = getPatchCompanyAttendancesProjectsIdMutationOptions<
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

export function getCompanyTimeOffTypesQueryKey(
  options?: Parameters<(typeof client.company)['time-off-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/time-off-types', keyArgs] as const
}

export function getCompanyTimeOffTypesQueryOptions(
  options?: Parameters<(typeof client.company)['time-off-types']['get']>[0],
) {
  return {
    queryKey: getCompanyTimeOffTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company['time-off-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyTimeOffTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyTimeOffTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['time-off-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyTimeOffTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company['time-off-types'].get({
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

export function getCompanyTimeOffsQueryKey(
  options?: Parameters<(typeof client.company)['time-offs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/time-offs', keyArgs] as const
}

export function getCompanyTimeOffsQueryOptions(
  options?: Parameters<(typeof client.company)['time-offs']['get']>[0],
) {
  return {
    queryKey: getCompanyTimeOffsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company['time-offs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyTimeOffs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyTimeOffsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['time-offs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyTimeOffsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company['time-offs'].get({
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

export function getPostCompanyTimeOffsMutationKey() {
  return ['company', '/company/time-offs', 'POST'] as const
}

export function getPostCompanyTimeOffsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['time-offs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.company)['time-offs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.company)['time-offs']['post']>[0]
      options?: Parameters<(typeof client.company)['time-offs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompanyTimeOffsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company['time-offs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompanyTimeOffs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['time-offs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['time-offs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.company)['time-offs']['post']>[0]
            options?: Parameters<(typeof client.company)['time-offs']['post']>[1]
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
  const mutationDefaults = getPostCompanyTimeOffsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCompanyTimeOffsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.company)['time-offs']>[0]>,
) {
  return ['company', '/company/time-offs/{id}', toValue(params)] as const
}

export function getCompanyTimeOffsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.company)['time-offs']>[0]>,
  options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompanyTimeOffsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company['time-offs'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyTimeOffsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.company)['time-offs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyTimeOffsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompanyTimeOffsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company['time-offs'](toValue(params)).get({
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

export function getDeleteCompanyTimeOffsIdMutationKey() {
  return ['company', '/company/time-offs/{id}', 'DELETE'] as const
}

export function getDeleteCompanyTimeOffsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.company)['time-offs']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompanyTimeOffsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company['time-offs'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompanyTimeOffsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.company)['time-offs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[1]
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
  const mutationDefaults = getDeleteCompanyTimeOffsIdMutationOptions<TError, TOnMutateResult>(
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

export function getCompanyAbsencePeriodsQueryKey(
  options?: Parameters<(typeof client.company)['absence-periods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/absence-periods', keyArgs] as const
}

export function getCompanyAbsencePeriodsQueryOptions(
  options?: Parameters<(typeof client.company)['absence-periods']['get']>[0],
) {
  return {
    queryKey: getCompanyAbsencePeriodsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company['absence-periods'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyAbsencePeriods<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyAbsencePeriodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['absence-periods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyAbsencePeriodsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company['absence-periods'].get({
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

export function getPostCompanyAbsencePeriodsMutationKey() {
  return ['company', '/company/absence-periods', 'POST'] as const
}

export function getPostCompanyAbsencePeriodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['absence-periods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.company)['absence-periods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.company)['absence-periods']['post']>[0]
      options?: Parameters<(typeof client.company)['absence-periods']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompanyAbsencePeriodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company['absence-periods'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompanyAbsencePeriods<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['absence-periods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['absence-periods']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.company)['absence-periods']['post']>[0]
            options?: Parameters<(typeof client.company)['absence-periods']['post']>[1]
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
  const mutationDefaults = getPostCompanyAbsencePeriodsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCompanyAbsencePeriodsIdMutationKey() {
  return ['company', '/company/absence-periods/{id}', 'DELETE'] as const
}

export function getDeleteCompanyAbsencePeriodsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['absence-periods']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.company)['absence-periods']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.company)['absence-periods']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.company)['absence-periods']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.company)['absence-periods']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompanyAbsencePeriodsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company['absence-periods'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompanyAbsencePeriodsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['absence-periods']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.company)['absence-periods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.company)['absence-periods']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.company)['absence-periods']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.company)['absence-periods']>['delete']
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
  const mutationDefaults = getDeleteCompanyAbsencePeriodsIdMutationOptions<TError, TOnMutateResult>(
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

export function getCompanyDocumentCategoriesQueryKey() {
  return ['company', '/company/document-categories'] as const
}

export function getCompanyDocumentCategoriesQueryOptions(
  options?: Parameters<(typeof client.company)['document-categories']['get']>[0],
) {
  return {
    queryKey: getCompanyDocumentCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company['document-categories'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyDocumentCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyDocumentCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['document-categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyDocumentCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company['document-categories'].get({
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

export function getPostCompanyDocumentsMutationKey() {
  return ['company', '/company/documents', 'POST'] as const
}

export function getPostCompanyDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.company.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.company.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.company.documents.post>[0]
      options?: Parameters<typeof client.company.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompanyDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompanyDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.company.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.documents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.company.documents.post>[0]
            options?: Parameters<typeof client.company.documents.post>[1]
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
  const mutationDefaults = getPostCompanyDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCompanyCustomReportsReportsQueryKey(
  options?: Parameters<(typeof client.company)['custom-reports']['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/custom-reports/reports', keyArgs] as const
}

export function getCompanyCustomReportsReportsQueryOptions(
  options?: Parameters<(typeof client.company)['custom-reports']['reports']['get']>[0],
) {
  return {
    queryKey: getCompanyCustomReportsReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company['custom-reports'].reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyCustomReportsReports<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyCustomReportsReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['custom-reports']['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyCustomReportsReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company['custom-reports'].reports.get({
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

export function getCompanyCustomReportsReportsReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.company)['custom-reports']['reports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'company',
    '/company/custom-reports/reports/{report_id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompanyCustomReportsReportsReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.company)['custom-reports']['reports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompanyCustomReportsReportsReportIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company['custom-reports']
        .reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyCustomReportsReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.company)['custom-reports']['reports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyCustomReportsReportsReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompanyCustomReportsReportsReportIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company['custom-reports']
          .reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompanyCustomReportsColumnsQueryKey(
  options?: Parameters<(typeof client.company)['custom-reports']['columns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/custom-reports/columns', keyArgs] as const
}

export function getCompanyCustomReportsColumnsQueryOptions(
  options?: Parameters<(typeof client.company)['custom-reports']['columns']['get']>[0],
) {
  return {
    queryKey: getCompanyCustomReportsColumnsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company['custom-reports'].columns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanyCustomReportsColumns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompanyCustomReportsColumnsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['custom-reports']['columns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyCustomReportsColumnsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company['custom-reports'].columns.get({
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
