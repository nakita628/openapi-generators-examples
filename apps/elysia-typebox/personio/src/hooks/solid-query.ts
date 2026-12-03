import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createCompanyEmployees<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.employees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.employees.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyEmployeesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.employees.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyEmployeesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCompanyEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompanyEmployeesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompanyEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.company.employees>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyEmployeesEmployeeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.company.employees>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompanyEmployeesEmployeeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchCompanyEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.company.employees>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCompanyEmployeesEmployeeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompanyEmployeesEmployeeIdAbsencesBalance<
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
  params: () => Parameters<typeof client.company.employees>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.company.employees>['absences']['balance']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyEmployeesEmployeeIdAbsencesBalanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.company.employees>['absences']['balance']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompanyEmployeesEmployeeIdAbsencesBalanceQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCompanyEmployeesCustomAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company.employees)['custom-attributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyEmployeesCustomAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company.employees)['custom-attributes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompanyEmployeesCustomAttributesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCompanyEmployeesAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.employees.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.company.employees.attributes.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.employees.attributes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyEmployeesAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.employees.attributes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyEmployeesAttributesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCompanyEmployeesEmployeeIdProfilePictureWidth<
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
  params: () => Parameters<typeof client.company.employees>[0],
  params2: () => Parameters<ReturnType<typeof client.company.employees>['profile-picture']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompanyEmployeesEmployeeIdProfilePictureWidthQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCompanyAttendances<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.attendances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.attendances.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyAttendancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.company.attendances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCompanyAttendancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCompanyAttendances<
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompanyAttendancesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCompanyAttendancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.company.attendances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCompanyAttendancesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchCompanyAttendancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.company.attendances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCompanyAttendancesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompanyAttendancesProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.company.attendances.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.company.attendances.projects.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.company.attendances.projects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyAttendancesProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.attendances.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyAttendancesProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCompanyAttendancesProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.company.attendances.projects.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompanyAttendancesProjectsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCompanyAttendancesProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.company.attendances.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCompanyAttendancesProjectsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchCompanyAttendancesProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.company.attendances.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCompanyAttendancesProjectsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompanyTimeOffTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyTimeOffTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['time-off-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyTimeOffTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCompanyTimeOffs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyTimeOffsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['time-offs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyTimeOffsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCompanyTimeOffs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['time-offs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompanyTimeOffsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompanyTimeOffsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.company)['time-offs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyTimeOffsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyTimeOffsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteCompanyTimeOffsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.company)['time-offs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCompanyTimeOffsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompanyAbsencePeriods<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['absence-periods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyAbsencePeriodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['absence-periods']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyAbsencePeriodsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCompanyAbsencePeriods<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['absence-periods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompanyAbsencePeriodsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCompanyAbsencePeriodsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['absence-periods']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.company)['absence-periods']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCompanyAbsencePeriodsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompanyDocumentCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['document-categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyDocumentCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['document-categories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyDocumentCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCompanyDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.company.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompanyDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompanyCustomReportsReports<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['custom-reports']['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyCustomReportsReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['custom-reports']['reports']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyCustomReportsReportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCompanyCustomReportsReportsReportId<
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
  params: () => Parameters<(typeof client.company)['custom-reports']['reports']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyCustomReportsReportsReportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.company)['custom-reports']['reports']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompanyCustomReportsReportsReportIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCompanyCustomReportsColumns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.company)['custom-reports']['columns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompanyCustomReportsColumnsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.company)['custom-reports']['columns']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompanyCustomReportsColumnsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
