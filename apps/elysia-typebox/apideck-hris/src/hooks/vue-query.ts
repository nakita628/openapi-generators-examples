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

export function getHrisKey() {
  return ['hris'] as const
}

export function getHrisCompaniesQueryKey(options: Parameters<typeof client.hris.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/companies', keyArgs] as const
}

export function getHrisCompaniesQueryOptions(
  options: Parameters<typeof client.hris.companies.get>[0],
) {
  return {
    queryKey: getHrisCompaniesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris.companies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHrisCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.companies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
          ReturnType<typeof getHrisCompaniesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hris.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHrisCompaniesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris.companies.get({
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

export function usePostHrisCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hris.companies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hris.companies.post>[0]
            options: Parameters<typeof client.hris.companies.post>[1]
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
  const mutationDefaults = getPostHrisCompaniesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHrisCompaniesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.companies>[0]>,
  options: Parameters<ReturnType<typeof client.hris.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/companies/{id}', toValue(params), keyArgs] as const
}

export function getHrisCompaniesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.companies>[0]>,
  options: Parameters<ReturnType<typeof client.hris.companies>['get']>[0],
) {
  return {
    queryKey: computed(() => getHrisCompaniesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris
        .companies(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHrisCompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisCompaniesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHrisCompaniesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris
          .companies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.hris.companies>[0]>) {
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
      const { data, error } = await client.hris.companies(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHrisCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteHrisCompaniesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.hris.companies>[0]>) {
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
      const { data, error } = await client.hris.companies(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchHrisCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchHrisCompaniesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHrisDepartmentsQueryKey(
  options: Parameters<typeof client.hris.departments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/departments', keyArgs] as const
}

export function getHrisDepartmentsQueryOptions(
  options: Parameters<typeof client.hris.departments.get>[0],
) {
  return {
    queryKey: getHrisDepartmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris.departments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHrisDepartments<
  TData = Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.departments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
          ReturnType<typeof getHrisDepartmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hris.departments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHrisDepartmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris.departments.get({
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

export function usePostHrisDepartments<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.departments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHrisDepartmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHrisDepartmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.departments>[0]>,
  options: Parameters<ReturnType<typeof client.hris.departments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/departments/{id}', toValue(params), keyArgs] as const
}

export function getHrisDepartmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.departments>[0]>,
  options: Parameters<ReturnType<typeof client.hris.departments>['get']>[0],
) {
  return {
    queryKey: computed(() => getHrisDepartmentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris
        .departments(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHrisDepartmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.departments>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisDepartmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.departments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHrisDepartmentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris
          .departments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.hris.departments>[0]>) {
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
      const { data, error } = await client.hris.departments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHrisDepartmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.departments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteHrisDepartmentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchHrisDepartmentsIdMutationKey() {
  return ['hris', '/hris/departments/{id}', 'PATCH'] as const
}

export function getPatchHrisDepartmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hris.departments>[0]>) {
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
      const { data, error } = await client.hris.departments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchHrisDepartmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.departments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchHrisDepartmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHrisEmployeesQueryKey(options: Parameters<typeof client.hris.employees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/employees', keyArgs] as const
}

export function getHrisEmployeesQueryOptions(
  options: Parameters<typeof client.hris.employees.get>[0],
) {
  return {
    queryKey: getHrisEmployeesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris.employees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHrisEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.employees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
          ReturnType<typeof getHrisEmployeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hris.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHrisEmployeesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris.employees.get({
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

export function usePostHrisEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hris.employees.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hris.employees.post>[0]
            options: Parameters<typeof client.hris.employees.post>[1]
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
  const mutationDefaults = getPostHrisEmployeesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHrisEmployeesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.employees>[0]>,
  options: Parameters<ReturnType<typeof client.hris.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/employees/{id}', toValue(params), keyArgs] as const
}

export function getHrisEmployeesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.employees>[0]>,
  options: Parameters<ReturnType<typeof client.hris.employees>['get']>[0],
) {
  return {
    queryKey: computed(() => getHrisEmployeesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris
        .employees(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHrisEmployeesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.employees>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisEmployeesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHrisEmployeesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris
          .employees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.hris.employees>[0]>) {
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
      const { data, error } = await client.hris.employees(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHrisEmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteHrisEmployeesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.hris.employees>[0]>) {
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
      const { data, error } = await client.hris.employees(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchHrisEmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchHrisEmployeesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHrisJobsEmployeesEmployeeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.jobs.employees>[0]>,
  options: Parameters<ReturnType<typeof client.hris.jobs.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/jobs/employees/{employee_id}', toValue(params), keyArgs] as const
}

export function getHrisJobsEmployeesEmployeeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.jobs.employees>[0]>,
  options: Parameters<ReturnType<typeof client.hris.jobs.employees>['get']>[0],
) {
  return {
    queryKey: computed(() => getHrisJobsEmployeesEmployeeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris.jobs
        .employees(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHrisJobsEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.jobs.employees>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisJobsEmployeesEmployeeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.jobs.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHrisJobsEmployeesEmployeeIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris.jobs
          .employees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHrisJobsEmployeesEmployeeIdJobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.jobs.employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hris.jobs.employees>['jobs']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hris',
    '/hris/jobs/employees/{employee_id}/jobs/{job_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHrisJobsEmployeesEmployeeIdJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.jobs.employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hris.jobs.employees>['jobs']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getHrisJobsEmployeesEmployeeIdJobsJobIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris.jobs
        .employees(toValue(params))
        .jobs(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHrisJobsEmployeesEmployeeIdJobsJobId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.hris.jobs.employees>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hris.jobs.employees>['jobs']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisJobsEmployeesEmployeeIdJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHrisJobsEmployeesEmployeeIdJobsJobIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris.jobs
          .employees(toValue(params))
          .jobs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHrisPayrollsQueryKey(options: Parameters<typeof client.hris.payrolls.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/payrolls', keyArgs] as const
}

export function getHrisPayrollsQueryOptions(
  options: Parameters<typeof client.hris.payrolls.get>[0],
) {
  return {
    queryKey: getHrisPayrollsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris.payrolls.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHrisPayrolls<
  TData = Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hris.payrolls.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
          ReturnType<typeof getHrisPayrollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hris.payrolls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHrisPayrollsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris.payrolls.get({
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

export function getHrisPayrollsEmployeesEmployeeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.payrolls.employees>[0]>,
  options: Parameters<ReturnType<typeof client.hris.payrolls.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/payrolls/employees/{employee_id}', toValue(params), keyArgs] as const
}

export function getHrisPayrollsEmployeesEmployeeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.payrolls.employees>[0]>,
  options: Parameters<ReturnType<typeof client.hris.payrolls.employees>['get']>[0],
) {
  return {
    queryKey: computed(() => getHrisPayrollsEmployeesEmployeeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris.payrolls
        .employees(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHrisPayrollsEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.payrolls.employees>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisPayrollsEmployeesEmployeeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.payrolls.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHrisPayrollsEmployeesEmployeeIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris.payrolls
          .employees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.payrolls.employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hris',
    '/hris/payrolls/employees/{employee_id}/payrolls/{payroll_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.payrolls.employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris.payrolls
        .employees(toValue(params))
        .payrolls(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHrisPayrollsEmployeesEmployeeIdPayrollsPayrollId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.hris.payrolls.employees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris.payrolls
          .employees(toValue(params))
          .payrolls(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHrisPayrollsPayrollIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.payrolls>[0]>,
  options: Parameters<ReturnType<typeof client.hris.payrolls>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/payrolls/{payroll_id}', toValue(params), keyArgs] as const
}

export function getHrisPayrollsPayrollIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.payrolls>[0]>,
  options: Parameters<ReturnType<typeof client.hris.payrolls>['get']>[0],
) {
  return {
    queryKey: computed(() => getHrisPayrollsPayrollIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris
        .payrolls(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHrisPayrollsPayrollId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.payrolls>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisPayrollsPayrollIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.payrolls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHrisPayrollsPayrollIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris
          .payrolls(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHrisSchedulesEmployeesEmployeeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.schedules.employees>[0]>,
  options: Parameters<ReturnType<typeof client.hris.schedules.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/schedules/employees/{employee_id}', toValue(params), keyArgs] as const
}

export function getHrisSchedulesEmployeesEmployeeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.schedules.employees>[0]>,
  options: Parameters<ReturnType<typeof client.hris.schedules.employees>['get']>[0],
) {
  return {
    queryKey: computed(() => getHrisSchedulesEmployeesEmployeeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris.schedules
        .employees(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHrisSchedulesEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hris.schedules.employees>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisSchedulesEmployeesEmployeeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hris.schedules.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHrisSchedulesEmployeesEmployeeIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris.schedules
          .employees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHrisTimeOffRequestsQueryKey(
  options: Parameters<(typeof client.hris)['time-off-requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/time-off-requests', keyArgs] as const
}

export function getHrisTimeOffRequestsQueryOptions(
  options: Parameters<(typeof client.hris)['time-off-requests']['get']>[0],
) {
  return {
    queryKey: getHrisTimeOffRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris['time-off-requests'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHrisTimeOffRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisTimeOffRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.hris)['time-off-requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHrisTimeOffRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris['time-off-requests'].get({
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

export function usePostHrisTimeOffRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHrisTimeOffRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHrisTimeOffRequestsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.hris)['time-off-requests']>[0]>,
  options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/time-off-requests/{id}', toValue(params), keyArgs] as const
}

export function getHrisTimeOffRequestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.hris)['time-off-requests']>[0]>,
  options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['get']>[0],
) {
  return {
    queryKey: computed(() => getHrisTimeOffRequestsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hris['time-off-requests'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHrisTimeOffRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.hris)['time-off-requests']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHrisTimeOffRequestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHrisTimeOffRequestsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hris['time-off-requests'](toValue(params)).get({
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

export function getDeleteHrisTimeOffRequestsIdMutationKey() {
  return ['hris', '/hris/time-off-requests/{id}', 'DELETE'] as const
}

export function getDeleteHrisTimeOffRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.hris)['time-off-requests']>[0]>) {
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
      const { data, error } = await client.hris['time-off-requests'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHrisTimeOffRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.hris)['time-off-requests']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteHrisTimeOffRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchHrisTimeOffRequestsIdMutationKey() {
  return ['hris', '/hris/time-off-requests/{id}', 'PATCH'] as const
}

export function getPatchHrisTimeOffRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.hris)['time-off-requests']>[0]>) {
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
      const { data, error } = await client.hris['time-off-requests'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchHrisTimeOffRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.hris)['time-off-requests']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchHrisTimeOffRequestsIdMutationOptions<TError, TOnMutateResult>(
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
