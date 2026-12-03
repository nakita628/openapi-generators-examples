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

export function getCompanyEmployeesQueryKey() {
  return ['company', '/company/employees'] as const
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
    queryKey: getCompanyEmployeesQueryKey(),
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
