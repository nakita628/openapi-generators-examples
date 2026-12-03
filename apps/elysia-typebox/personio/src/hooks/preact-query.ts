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

export function getCompanyKey() {
  return ['company'] as const
}

export function getCompanyEmployeesQueryKey(
  options?: Parameters<typeof client.company.employees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/employees', keyArgs] as const
}

export function getCompanyEmployeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.employees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.get>>['error'], null>,
>(options?: Parameters<typeof client.company.employees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.company.employees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyEmployeesQueryKey>
  >({
    queryKey: getCompanyEmployeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company.employees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.company.employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompanyEmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanyEmployees<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.employees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.company.employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompanyEmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.company.employees.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.company.employees.post>[0]
          options?: Parameters<typeof client.company.employees.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.company.employees>[0],
) {
  return ['company', '/company/employees/{employee_id}', params] as const
}

export function getCompanyEmployeesEmployeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.company.employees>[0],
  options?: Parameters<ReturnType<typeof client.company.employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyEmployeesEmployeeIdQueryKey>
  >({
    queryKey: getCompanyEmployeesEmployeeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company
        .employees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.company.employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesEmployeeIdQueryKey>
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
      ...getCompanyEmployeesEmployeeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompanyEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.company.employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.company.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompanyEmployeesEmployeeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.company.employees>[0]) {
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
      const { data, error } = await client.company.employees(params).patch(body, options)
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
  params: Parameters<typeof client.company.employees>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.company.employees>[0],
) {
  return ['company', '/company/employees/{employee_id}/absences/balance', params] as const
}

export function getCompanyEmployeesEmployeeIdAbsencesBalanceQueryOptions<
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
  params: Parameters<typeof client.company.employees>[0],
  options?: Parameters<
    ReturnType<typeof client.company.employees>['absences']['balance']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.company.employees>['absences']['balance']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyEmployeesEmployeeIdAbsencesBalanceQueryKey>
  >({
    queryKey: getCompanyEmployeesEmployeeIdAbsencesBalanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company
        .employees(params)
        .absences.balance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.company.employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.company.employees>['absences']['balance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesEmployeeIdAbsencesBalanceQueryKey>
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
      ...getCompanyEmployeesEmployeeIdAbsencesBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompanyEmployeesEmployeeIdAbsencesBalance<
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
  params: Parameters<typeof client.company.employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.company.employees>['absences']['balance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesEmployeeIdAbsencesBalanceQueryKey>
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
  return useSuspenseQuery(
    {
      ...getCompanyEmployeesEmployeeIdAbsencesBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompanyEmployeesCustomAttributesQueryKey() {
  return ['company', '/company/employees/custom-attributes'] as const
}

export function getCompanyEmployeesCustomAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.company.employees)['custom-attributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyEmployeesCustomAttributesQueryKey>
  >({
    queryKey: getCompanyEmployeesCustomAttributesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company.employees['custom-attributes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesCustomAttributesQueryKey>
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
      ...getCompanyEmployeesCustomAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompanyEmployeesCustomAttributes<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesCustomAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company.employees)['custom-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompanyEmployeesCustomAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompanyEmployeesAttributesQueryKey() {
  return ['company', '/company/employees/attributes'] as const
}

export function getCompanyEmployeesAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.employees.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.company.employees.attributes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.company.employees.attributes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.company.employees.attributes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyEmployeesAttributesQueryKey>
  >({
    queryKey: getCompanyEmployeesAttributesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company.employees.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.company.employees.attributes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.employees.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompanyEmployeesAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanyEmployeesAttributes<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.company.employees.attributes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyEmployeesAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.employees.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompanyEmployeesAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCompanyEmployeesEmployeeIdProfilePictureWidthQueryKey(
  params: Parameters<typeof client.company.employees>[0],
  params2: Parameters<ReturnType<typeof client.company.employees>['profile-picture']>[0],
) {
  return [
    'company',
    '/company/employees/{employee_id}/profile-picture/{width}',
    params,
    params2,
  ] as const
}

export function getCompanyEmployeesEmployeeIdProfilePictureWidthQueryOptions<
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
  params: Parameters<typeof client.company.employees>[0],
  params2: Parameters<ReturnType<typeof client.company.employees>['profile-picture']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompanyEmployeesEmployeeIdProfilePictureWidthQueryKey>
  >({
    queryKey: getCompanyEmployeesEmployeeIdProfilePictureWidthQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company
        .employees(params)
        ['profile-picture'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.company.employees>[0],
  params2: Parameters<ReturnType<typeof client.company.employees>['profile-picture']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getCompanyEmployeesEmployeeIdProfilePictureWidthQueryKey>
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
      ...getCompanyEmployeesEmployeeIdProfilePictureWidthQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompanyEmployeesEmployeeIdProfilePictureWidth<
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
  params: Parameters<typeof client.company.employees>[0],
  params2: Parameters<ReturnType<typeof client.company.employees>['profile-picture']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getCompanyEmployeesEmployeeIdProfilePictureWidthQueryKey>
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
  return useSuspenseQuery(
    {
      ...getCompanyEmployeesEmployeeIdProfilePictureWidthQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function getCompanyAttendancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.attendances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.get>>['error'], null>,
>(options: Parameters<typeof client.company.attendances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.company.attendances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyAttendancesQueryKey>
  >({
    queryKey: getCompanyAttendancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company.attendances.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.company.attendances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyAttendancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.company.attendances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCompanyAttendancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanyAttendances<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.attendances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.company.attendances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyAttendancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.company.attendances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCompanyAttendancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.company.attendances>[0]) {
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
      const { data, error } = await client.company.attendances(params).delete(body, options)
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
  params: Parameters<typeof client.company.attendances>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.company.attendances>[0]) {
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
      const { data, error } = await client.company.attendances(params).patch(body, options)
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
  params: Parameters<typeof client.company.attendances>[0],
  options?: {
    mutation?: Omit<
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

export function getCompanyAttendancesProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.attendances.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.company.attendances.projects.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.company.attendances.projects.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.company.attendances.projects.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyAttendancesProjectsQueryKey>
  >({
    queryKey: getCompanyAttendancesProjectsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company.attendances.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.company.attendances.projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyAttendancesProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.attendances.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompanyAttendancesProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanyAttendancesProjects<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.company.attendances.projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyAttendancesProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.attendances.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompanyAttendancesProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.company.attendances.projects>[0]) {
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
        .projects(params)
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
  params: Parameters<typeof client.company.attendances.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.company.attendances.projects>[0]) {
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
      const { data, error } = await client.company.attendances.projects(params).patch(body, options)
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
  params: Parameters<typeof client.company.attendances.projects>[0],
  options?: {
    mutation?: Omit<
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

export function getCompanyTimeOffTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.company)['time-off-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyTimeOffTypesQueryKey>
  >({
    queryKey: getCompanyTimeOffTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company['time-off-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyTimeOffTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['time-off-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompanyTimeOffTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanyTimeOffTypes<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyTimeOffTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['time-off-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompanyTimeOffTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCompanyTimeOffsQueryKey(
  options?: Parameters<(typeof client.company)['time-offs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/time-offs', keyArgs] as const
}

export function getCompanyTimeOffsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.company)['time-offs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyTimeOffsQueryKey>
  >({
    queryKey: getCompanyTimeOffsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company['time-offs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyTimeOffsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['time-offs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompanyTimeOffsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanyTimeOffs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyTimeOffsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['time-offs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompanyTimeOffsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.company)['time-offs']>[0],
) {
  return ['company', '/company/time-offs/{id}', params] as const
}

export function getCompanyTimeOffsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.company)['time-offs']>[0],
  options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyTimeOffsIdQueryKey>
  >({
    queryKey: getCompanyTimeOffsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company['time-offs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.company)['time-offs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyTimeOffsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompanyTimeOffsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanyTimeOffsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.company)['time-offs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyTimeOffsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompanyTimeOffsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<(typeof client.company)['time-offs']>[0]) {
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
      const { data, error } = await client.company['time-offs'](params).delete(body, options)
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
  params: Parameters<(typeof client.company)['time-offs']>[0],
  options?: {
    mutation?: Omit<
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

export function getCompanyAbsencePeriodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.company)['absence-periods']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyAbsencePeriodsQueryKey>
  >({
    queryKey: getCompanyAbsencePeriodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company['absence-periods'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyAbsencePeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['absence-periods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompanyAbsencePeriodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanyAbsencePeriods<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyAbsencePeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['absence-periods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompanyAbsencePeriodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<(typeof client.company)['absence-periods']>[0]) {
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
      const { data, error } = await client.company['absence-periods'](params).delete(body, options)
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
  params: Parameters<(typeof client.company)['absence-periods']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getCompanyDocumentCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.company)['document-categories']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyDocumentCategoriesQueryKey>
  >({
    queryKey: getCompanyDocumentCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company['document-categories'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyDocumentCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['document-categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompanyDocumentCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanyDocumentCategories<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyDocumentCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['document-categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompanyDocumentCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.company.documents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.company.documents.post>[0]
          options?: Parameters<typeof client.company.documents.post>[1]
        },
        TOnMutateResult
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

export function getCompanyCustomReportsReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.company)['custom-reports']['reports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyCustomReportsReportsQueryKey>
  >({
    queryKey: getCompanyCustomReportsReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company['custom-reports'].reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyCustomReportsReportsQueryKey>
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
      ...getCompanyCustomReportsReportsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompanyCustomReportsReports<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyCustomReportsReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['custom-reports']['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompanyCustomReportsReportsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompanyCustomReportsReportsReportIdQueryKey(
  params: Parameters<(typeof client.company)['custom-reports']['reports']>[0],
  options?: Parameters<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/custom-reports/reports/{report_id}', params, keyArgs] as const
}

export function getCompanyCustomReportsReportsReportIdQueryOptions<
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
  params: Parameters<(typeof client.company)['custom-reports']['reports']>[0],
  options?: Parameters<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyCustomReportsReportsReportIdQueryKey>
  >({
    queryKey: getCompanyCustomReportsReportsReportIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company['custom-reports']
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.company)['custom-reports']['reports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyCustomReportsReportsReportIdQueryKey>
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
      ...getCompanyCustomReportsReportsReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompanyCustomReportsReportsReportId<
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
  params: Parameters<(typeof client.company)['custom-reports']['reports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyCustomReportsReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompanyCustomReportsReportsReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getCompanyCustomReportsColumnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.company)['custom-reports']['columns']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompanyCustomReportsColumnsQueryKey>
  >({
    queryKey: getCompanyCustomReportsColumnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.company['custom-reports'].columns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyCustomReportsColumnsQueryKey>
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
      ...getCompanyCustomReportsColumnsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompanyCustomReportsColumns<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompanyCustomReportsColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['custom-reports']['columns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompanyCustomReportsColumnsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
