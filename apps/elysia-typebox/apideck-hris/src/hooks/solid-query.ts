import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getHrisKey() {
  return ['hris'] as const
}

export function getHrisCompaniesQueryKey(options: Parameters<typeof client.hris.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/companies', keyArgs] as const
}

export function getHrisCompaniesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.companies.get>>['error'], null>,
>(options: Parameters<typeof client.hris.companies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHrisCompaniesQueryKey>
  >({
    queryKey: getHrisCompaniesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris.companies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHrisCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.companies.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHrisCompaniesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hris.companies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHrisCompaniesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostHrisCompaniesMutationKey() {
  return ['hris', '/hris/companies', 'POST'] as const
}

export function getPostHrisCompaniesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hris.companies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hris.companies.post>[0]
      options: Parameters<typeof client.hris.companies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHrisCompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris.companies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHrisCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hris.companies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hris.companies.post>[0]
            options: Parameters<typeof client.hris.companies.post>[1]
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
    const mutationDefaults = getPostHrisCompaniesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHrisCompaniesIdQueryKey(
  params: Parameters<typeof client.hris.companies>[0],
  options: Parameters<ReturnType<typeof client.hris.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/companies/{id}', params, keyArgs] as const
}

export function getHrisCompaniesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.companies>[0],
  options: Parameters<ReturnType<typeof client.hris.companies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisCompaniesIdQueryKey>
  >({
    queryKey: getHrisCompaniesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris
        .companies(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHrisCompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hris.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisCompaniesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.companies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHrisCompaniesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteHrisCompaniesIdMutationKey() {
  return ['hris', '/hris/companies/{id}', 'DELETE'] as const
}

export function getDeleteHrisCompaniesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hris.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.companies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hris.companies>['delete']>[0]
      options: Parameters<ReturnType<typeof client.hris.companies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHrisCompaniesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris.companies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteHrisCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hris.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.companies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.hris.companies>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hris.companies>['delete']>[1]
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
    const mutationDefaults = getDeleteHrisCompaniesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchHrisCompaniesIdMutationKey() {
  return ['hris', '/hris/companies/{id}', 'PATCH'] as const
}

export function getPatchHrisCompaniesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hris.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.companies>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hris.companies>['patch']>[0]
      options: Parameters<ReturnType<typeof client.hris.companies>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchHrisCompaniesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris.companies(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchHrisCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hris.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.companies>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hris.companies>['patch']>[0]
            options: Parameters<ReturnType<typeof client.hris.companies>['patch']>[1]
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
    const mutationDefaults = getPatchHrisCompaniesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHrisDepartmentsQueryKey(
  options: Parameters<typeof client.hris.departments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/departments', keyArgs] as const
}

export function getHrisDepartmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.departments.get>>['error'], null>,
>(options: Parameters<typeof client.hris.departments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHrisDepartmentsQueryKey>
  >({
    queryKey: getHrisDepartmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris.departments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHrisDepartments<
  TData = Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.departments.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHrisDepartmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hris.departments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHrisDepartmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostHrisDepartmentsMutationKey() {
  return ['hris', '/hris/departments', 'POST'] as const
}

export function getPostHrisDepartmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.departments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hris.departments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hris.departments.post>[0]
      options: Parameters<typeof client.hris.departments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHrisDepartmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris.departments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHrisDepartments<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.departments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hris.departments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hris.departments.post>[0]
            options: Parameters<typeof client.hris.departments.post>[1]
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
    const mutationDefaults = getPostHrisDepartmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHrisDepartmentsIdQueryKey(
  params: Parameters<typeof client.hris.departments>[0],
  options: Parameters<ReturnType<typeof client.hris.departments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/departments/{id}', params, keyArgs] as const
}

export function getHrisDepartmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.departments>[0],
  options: Parameters<ReturnType<typeof client.hris.departments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisDepartmentsIdQueryKey>
  >({
    queryKey: getHrisDepartmentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris
        .departments(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHrisDepartmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hris.departments>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisDepartmentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.departments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHrisDepartmentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteHrisDepartmentsIdMutationKey() {
  return ['hris', '/hris/departments/{id}', 'DELETE'] as const
}

export function getDeleteHrisDepartmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hris.departments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.departments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hris.departments>['delete']>[0]
      options: Parameters<ReturnType<typeof client.hris.departments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHrisDepartmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris.departments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteHrisDepartmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hris.departments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.departments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.hris.departments>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hris.departments>['delete']>[1]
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
    const mutationDefaults = getDeleteHrisDepartmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchHrisDepartmentsIdMutationKey() {
  return ['hris', '/hris/departments/{id}', 'PATCH'] as const
}

export function getPatchHrisDepartmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hris.departments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.departments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hris.departments>['patch']>[0]
      options: Parameters<ReturnType<typeof client.hris.departments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchHrisDepartmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris.departments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchHrisDepartmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hris.departments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.departments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hris.departments>['patch']>[0]
            options: Parameters<ReturnType<typeof client.hris.departments>['patch']>[1]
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
    const mutationDefaults = getPatchHrisDepartmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHrisEmployeesQueryKey(options: Parameters<typeof client.hris.employees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/employees', keyArgs] as const
}

export function getHrisEmployeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.employees.get>>['error'], null>,
>(options: Parameters<typeof client.hris.employees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHrisEmployeesQueryKey>
  >({
    queryKey: getHrisEmployeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris.employees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHrisEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.employees.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHrisEmployeesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hris.employees.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHrisEmployeesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostHrisEmployeesMutationKey() {
  return ['hris', '/hris/employees', 'POST'] as const
}

export function getPostHrisEmployeesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hris.employees.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hris.employees.post>[0]
      options: Parameters<typeof client.hris.employees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHrisEmployeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris.employees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHrisEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hris.employees.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hris.employees.post>[0]
            options: Parameters<typeof client.hris.employees.post>[1]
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
    const mutationDefaults = getPostHrisEmployeesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHrisEmployeesIdQueryKey(
  params: Parameters<typeof client.hris.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/employees/{id}', params, keyArgs] as const
}

export function getHrisEmployeesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisEmployeesIdQueryKey>
  >({
    queryKey: getHrisEmployeesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris
        .employees(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHrisEmployeesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hris.employees>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisEmployeesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.employees>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHrisEmployeesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteHrisEmployeesIdMutationKey() {
  return ['hris', '/hris/employees/{id}', 'DELETE'] as const
}

export function getDeleteHrisEmployeesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hris.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.employees>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hris.employees>['delete']>[0]
      options: Parameters<ReturnType<typeof client.hris.employees>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHrisEmployeesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris.employees(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteHrisEmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hris.employees>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.employees>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.hris.employees>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hris.employees>['delete']>[1]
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
    const mutationDefaults = getDeleteHrisEmployeesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchHrisEmployeesIdMutationKey() {
  return ['hris', '/hris/employees/{id}', 'PATCH'] as const
}

export function getPatchHrisEmployeesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hris.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.employees>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hris.employees>['patch']>[0]
      options: Parameters<ReturnType<typeof client.hris.employees>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchHrisEmployeesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris.employees(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchHrisEmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hris.employees>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.employees>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hris.employees>['patch']>[0]
            options: Parameters<ReturnType<typeof client.hris.employees>['patch']>[1]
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
    const mutationDefaults = getPatchHrisEmployeesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHrisJobsEmployeesEmployeeIdQueryKey(
  params: Parameters<typeof client.hris.jobs.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.jobs.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/jobs/employees/{employee_id}', params, keyArgs] as const
}

export function getHrisJobsEmployeesEmployeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.jobs.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.jobs.employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisJobsEmployeesEmployeeIdQueryKey>
  >({
    queryKey: getHrisJobsEmployeesEmployeeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris.jobs
        .employees(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHrisJobsEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hris.jobs.employees>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisJobsEmployeesEmployeeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.jobs.employees>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHrisJobsEmployeesEmployeeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHrisJobsEmployeesEmployeeIdJobsJobIdQueryKey(
  params: Parameters<typeof client.hris.jobs.employees>[0],
  params2: Parameters<ReturnType<typeof client.hris.jobs.employees>['jobs']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hris',
    '/hris/jobs/employees/{employee_id}/jobs/{job_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getHrisJobsEmployeesEmployeeIdJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.jobs.employees>[0],
  params2: Parameters<ReturnType<typeof client.hris.jobs.employees>['jobs']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisJobsEmployeesEmployeeIdJobsJobIdQueryKey>
  >({
    queryKey: getHrisJobsEmployeesEmployeeIdJobsJobIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris.jobs
        .employees(params)
        .jobs(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHrisJobsEmployeesEmployeeIdJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hris.jobs.employees>[0],
  params2: () => Parameters<ReturnType<typeof client.hris.jobs.employees>['jobs']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisJobsEmployeesEmployeeIdJobsJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHrisJobsEmployeesEmployeeIdJobsJobIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHrisPayrollsQueryKey(options: Parameters<typeof client.hris.payrolls.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/payrolls', keyArgs] as const
}

export function getHrisPayrollsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.payrolls.get>>['error'], null>,
>(options: Parameters<typeof client.hris.payrolls.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHrisPayrollsQueryKey>
  >({
    queryKey: getHrisPayrollsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris.payrolls.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHrisPayrolls<
  TData = Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.payrolls.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHrisPayrollsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hris.payrolls.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHrisPayrollsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHrisPayrollsEmployeesEmployeeIdQueryKey(
  params: Parameters<typeof client.hris.payrolls.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.payrolls.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/payrolls/employees/{employee_id}', params, keyArgs] as const
}

export function getHrisPayrollsEmployeesEmployeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.payrolls.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.payrolls.employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisPayrollsEmployeesEmployeeIdQueryKey>
  >({
    queryKey: getHrisPayrollsEmployeesEmployeeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris.payrolls
        .employees(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHrisPayrollsEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hris.payrolls.employees>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisPayrollsEmployeesEmployeeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.payrolls.employees>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHrisPayrollsEmployeesEmployeeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryKey(
  params: Parameters<typeof client.hris.payrolls.employees>[0],
  params2: Parameters<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hris',
    '/hris/payrolls/employees/{employee_id}/payrolls/{payroll_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.payrolls.employees>[0],
  params2: Parameters<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryKey>
  >({
    queryKey: getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris.payrolls
        .employees(params)
        .payrolls(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHrisPayrollsEmployeesEmployeeIdPayrollsPayrollId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hris.payrolls.employees>[0],
  params2: () => Parameters<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHrisPayrollsPayrollIdQueryKey(
  params: Parameters<typeof client.hris.payrolls>[0],
  options: Parameters<ReturnType<typeof client.hris.payrolls>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/payrolls/{payroll_id}', params, keyArgs] as const
}

export function getHrisPayrollsPayrollIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.payrolls>[0],
  options: Parameters<ReturnType<typeof client.hris.payrolls>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisPayrollsPayrollIdQueryKey>
  >({
    queryKey: getHrisPayrollsPayrollIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris
        .payrolls(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHrisPayrollsPayrollId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hris.payrolls>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisPayrollsPayrollIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.payrolls>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHrisPayrollsPayrollIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHrisSchedulesEmployeesEmployeeIdQueryKey(
  params: Parameters<typeof client.hris.schedules.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.schedules.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/schedules/employees/{employee_id}', params, keyArgs] as const
}

export function getHrisSchedulesEmployeesEmployeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.schedules.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.schedules.employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisSchedulesEmployeesEmployeeIdQueryKey>
  >({
    queryKey: getHrisSchedulesEmployeesEmployeeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris.schedules
        .employees(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHrisSchedulesEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hris.schedules.employees>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisSchedulesEmployeesEmployeeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.schedules.employees>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHrisSchedulesEmployeesEmployeeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHrisTimeOffRequestsQueryKey(
  options: Parameters<(typeof client.hris)['time-off-requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/time-off-requests', keyArgs] as const
}

export function getHrisTimeOffRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.hris)['time-off-requests']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisTimeOffRequestsQueryKey>
  >({
    queryKey: getHrisTimeOffRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris['time-off-requests'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHrisTimeOffRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisTimeOffRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.hris)['time-off-requests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHrisTimeOffRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostHrisTimeOffRequestsMutationKey() {
  return ['hris', '/hris/time-off-requests', 'POST'] as const
}

export function getPostHrisTimeOffRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.hris)['time-off-requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.hris)['time-off-requests']['post']>[0]
      options: Parameters<(typeof client.hris)['time-off-requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHrisTimeOffRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris['time-off-requests'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHrisTimeOffRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hris)['time-off-requests']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.hris)['time-off-requests']['post']>[0]
            options: Parameters<(typeof client.hris)['time-off-requests']['post']>[1]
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
    const mutationDefaults = getPostHrisTimeOffRequestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHrisTimeOffRequestsIdQueryKey(
  params: Parameters<(typeof client.hris)['time-off-requests']>[0],
  options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/time-off-requests/{id}', params, keyArgs] as const
}

export function getHrisTimeOffRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.hris)['time-off-requests']>[0],
  options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHrisTimeOffRequestsIdQueryKey>
  >({
    queryKey: getHrisTimeOffRequestsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hris['time-off-requests'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHrisTimeOffRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.hris)['time-off-requests']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHrisTimeOffRequestsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHrisTimeOffRequestsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteHrisTimeOffRequestsIdMutationKey() {
  return ['hris', '/hris/time-off-requests/{id}', 'DELETE'] as const
}

export function getDeleteHrisTimeOffRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.hris)['time-off-requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHrisTimeOffRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris['time-off-requests'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteHrisTimeOffRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.hris)['time-off-requests']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[1]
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
    const mutationDefaults = getDeleteHrisTimeOffRequestsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchHrisTimeOffRequestsIdMutationKey() {
  return ['hris', '/hris/time-off-requests/{id}', 'PATCH'] as const
}

export function getPatchHrisTimeOffRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.hris)['time-off-requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchHrisTimeOffRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hris['time-off-requests'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchHrisTimeOffRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.hris)['time-off-requests']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[1]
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
    const mutationDefaults = getPatchHrisTimeOffRequestsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
