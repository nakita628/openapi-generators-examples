import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getHrisKey() {
  return ['hris'] as const
}

export function getGetHrisCompaniesKey(options: Parameters<typeof client.hris.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/companies', keyArgs] as const
}

export function useGetHrisCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.companies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hris.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.companies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hris.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hris.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHrisCompaniesKey() {
  return ['hris', '/hris/companies', 'POST'] as const
}

export function usePostHrisCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.companies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.companies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hris.companies.post>[0]
      options: Parameters<typeof client.hris.companies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHrisCompaniesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hris.companies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hris.companies.post>[0]
        options: Parameters<typeof client.hris.companies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hris.companies.post>[0]
            options: Parameters<typeof client.hris.companies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris.companies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHrisCompaniesIdKey(
  params: Parameters<typeof client.hris.companies>[0],
  options: Parameters<ReturnType<typeof client.hris.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/companies/{id}', params, keyArgs] as const
}

export function useGetHrisCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisCompaniesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisCompaniesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteHrisCompaniesIdKey() {
  return ['hris', '/hris/companies/{id}', 'DELETE'] as const
}

export function useDeleteHrisCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.companies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hris.companies>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hris.companies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHrisCompaniesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.companies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hris.companies>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hris.companies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.hris.companies>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hris.companies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris.companies(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchHrisCompaniesIdKey() {
  return ['hris', '/hris/companies/{id}', 'PATCH'] as const
}

export function usePatchHrisCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.companies>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.companies>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hris.companies>['patch']>[0]
        options: Parameters<ReturnType<typeof client.hris.companies>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchHrisCompaniesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.companies>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hris.companies>['patch']>[0]
        options: Parameters<ReturnType<typeof client.hris.companies>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.hris.companies>['patch']>[0]
            options: Parameters<ReturnType<typeof client.hris.companies>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris.companies(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHrisDepartmentsKey(
  options: Parameters<typeof client.hris.departments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/departments', keyArgs] as const
}

export function useGetHrisDepartments<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.departments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hris.departments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisDepartmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.departments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisDepartments<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.departments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hris.departments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisDepartmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hris.departments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.departments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHrisDepartmentsKey() {
  return ['hris', '/hris/departments', 'POST'] as const
}

export function usePostHrisDepartments<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.departments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.departments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hris.departments.post>[0]
      options: Parameters<typeof client.hris.departments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHrisDepartmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hris.departments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hris.departments.post>[0]
        options: Parameters<typeof client.hris.departments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hris.departments.post>[0]
            options: Parameters<typeof client.hris.departments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris.departments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHrisDepartmentsIdKey(
  params: Parameters<typeof client.hris.departments>[0],
  options: Parameters<ReturnType<typeof client.hris.departments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/departments/{id}', params, keyArgs] as const
}

export function useGetHrisDepartmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.departments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.departments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisDepartmentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.departments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisDepartmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.departments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.departments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisDepartmentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.departments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.departments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteHrisDepartmentsIdKey() {
  return ['hris', '/hris/departments/{id}', 'DELETE'] as const
}

export function useDeleteHrisDepartmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.departments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.departments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hris.departments>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hris.departments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHrisDepartmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.departments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hris.departments>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hris.departments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.hris.departments>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hris.departments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris.departments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchHrisDepartmentsIdKey() {
  return ['hris', '/hris/departments/{id}', 'PATCH'] as const
}

export function usePatchHrisDepartmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.departments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.departments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.departments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hris.departments>['patch']>[0]
        options: Parameters<ReturnType<typeof client.hris.departments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchHrisDepartmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.departments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hris.departments>['patch']>[0]
        options: Parameters<ReturnType<typeof client.hris.departments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.hris.departments>['patch']>[0]
            options: Parameters<ReturnType<typeof client.hris.departments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris.departments(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHrisEmployeesKey(options: Parameters<typeof client.hris.employees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/employees', keyArgs] as const
}

export function useGetHrisEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.employees.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hris.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisEmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.employees.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hris.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisEmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hris.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHrisEmployeesKey() {
  return ['hris', '/hris/employees', 'POST'] as const
}

export function usePostHrisEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.employees.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.employees.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hris.employees.post>[0]
      options: Parameters<typeof client.hris.employees.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHrisEmployeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hris.employees.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hris.employees.post>[0]
        options: Parameters<typeof client.hris.employees.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hris.employees.post>[0]
            options: Parameters<typeof client.hris.employees.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris.employees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHrisEmployeesIdKey(
  params: Parameters<typeof client.hris.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/employees/{id}', params, keyArgs] as const
}

export function useGetHrisEmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisEmployeesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisEmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisEmployeesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteHrisEmployeesIdKey() {
  return ['hris', '/hris/employees/{id}', 'DELETE'] as const
}

export function useDeleteHrisEmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.employees>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hris.employees>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hris.employees>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHrisEmployeesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.employees>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hris.employees>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hris.employees>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.hris.employees>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hris.employees>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris.employees(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchHrisEmployeesIdKey() {
  return ['hris', '/hris/employees/{id}', 'PATCH'] as const
}

export function usePatchHrisEmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.employees>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.employees>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hris.employees>['patch']>[0]
        options: Parameters<ReturnType<typeof client.hris.employees>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchHrisEmployeesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.employees>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hris.employees>['patch']>[0]
        options: Parameters<ReturnType<typeof client.hris.employees>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.hris.employees>['patch']>[0]
            options: Parameters<ReturnType<typeof client.hris.employees>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris.employees(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHrisJobsEmployeesEmployeeIdKey(
  params: Parameters<typeof client.hris.jobs.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.jobs.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/jobs/employees/{employee_id}', params, keyArgs] as const
}

export function useGetHrisJobsEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.jobs.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.jobs.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisJobsEmployeesEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.jobs.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisJobsEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.jobs.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.jobs.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisJobsEmployeesEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.jobs.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.jobs.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHrisJobsEmployeesEmployeeIdJobsJobIdKey(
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

export function useGetHrisJobsEmployeesEmployeeIdJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.jobs.employees>[0],
  params2: Parameters<ReturnType<typeof client.hris.jobs.employees>['jobs']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisJobsEmployeesEmployeeIdJobsJobIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.jobs
          .employees(params)
          .jobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisJobsEmployeesEmployeeIdJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.jobs.employees>[0],
  params2: Parameters<ReturnType<typeof client.hris.jobs.employees>['jobs']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisJobsEmployeesEmployeeIdJobsJobIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.hris.jobs.employees>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.jobs
          .employees(params)
          .jobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHrisPayrollsKey(options: Parameters<typeof client.hris.payrolls.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/payrolls', keyArgs] as const
}

export function useGetHrisPayrolls<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.payrolls.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hris.payrolls.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisPayrollsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.payrolls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisPayrolls<
  TError = Exclude<Awaited<ReturnType<typeof client.hris.payrolls.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hris.payrolls.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisPayrollsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hris.payrolls.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.payrolls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHrisPayrollsEmployeesEmployeeIdKey(
  params: Parameters<typeof client.hris.payrolls.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.payrolls.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/payrolls/employees/{employee_id}', params, keyArgs] as const
}

export function useGetHrisPayrollsEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.payrolls.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.payrolls.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisPayrollsEmployeesEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.payrolls.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisPayrollsEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.payrolls.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.payrolls.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisPayrollsEmployeesEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.payrolls.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdKey(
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

export function useGetHrisPayrollsEmployeesEmployeeIdPayrollsPayrollId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.payrolls.employees>[0],
  params2: Parameters<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.payrolls
          .employees(params)
          .payrolls(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisPayrollsEmployeesEmployeeIdPayrollsPayrollId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.payrolls.employees>[0],
  params2: Parameters<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.hris.payrolls.employees>['payrolls']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.payrolls
          .employees(params)
          .payrolls(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHrisPayrollsPayrollIdKey(
  params: Parameters<typeof client.hris.payrolls>[0],
  options: Parameters<ReturnType<typeof client.hris.payrolls>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/payrolls/{payroll_id}', params, keyArgs] as const
}

export function useGetHrisPayrollsPayrollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.payrolls>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.payrolls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisPayrollsPayrollIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.payrolls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisPayrollsPayrollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.payrolls>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.payrolls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisPayrollsPayrollIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.payrolls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.payrolls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHrisSchedulesEmployeesEmployeeIdKey(
  params: Parameters<typeof client.hris.schedules.employees>[0],
  options: Parameters<ReturnType<typeof client.hris.schedules.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/schedules/employees/{employee_id}', params, keyArgs] as const
}

export function useGetHrisSchedulesEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.schedules.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.schedules.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisSchedulesEmployeesEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.schedules.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisSchedulesEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hris.schedules.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hris.schedules.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisSchedulesEmployeesEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hris.schedules.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris.schedules.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHrisTimeOffRequestsKey(
  options: Parameters<(typeof client.hris)['time-off-requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/time-off-requests', keyArgs] as const
}

export function useGetHrisTimeOffRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.hris)['time-off-requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisTimeOffRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris['time-off-requests'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisTimeOffRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.hris)['time-off-requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisTimeOffRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.hris)['time-off-requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris['time-off-requests'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHrisTimeOffRequestsKey() {
  return ['hris', '/hris/time-off-requests', 'POST'] as const
}

export function usePostHrisTimeOffRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hris)['time-off-requests']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.hris)['time-off-requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.hris)['time-off-requests']['post']>[0]
      options: Parameters<(typeof client.hris)['time-off-requests']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHrisTimeOffRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.hris)['time-off-requests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.hris)['time-off-requests']['post']>[0]
        options: Parameters<(typeof client.hris)['time-off-requests']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.hris)['time-off-requests']['post']>[0]
            options: Parameters<(typeof client.hris)['time-off-requests']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris['time-off-requests'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHrisTimeOffRequestsIdKey(
  params: Parameters<(typeof client.hris)['time-off-requests']>[0],
  options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hris', '/hris/time-off-requests/{id}', params, keyArgs] as const
}

export function useGetHrisTimeOffRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.hris)['time-off-requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisTimeOffRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris['time-off-requests'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHrisTimeOffRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.hris)['time-off-requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHrisTimeOffRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hris['time-off-requests'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteHrisTimeOffRequestsIdKey() {
  return ['hris', '/hris/time-off-requests/{id}', 'DELETE'] as const
}

export function useDeleteHrisTimeOffRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.hris)['time-off-requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHrisTimeOffRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris['time-off-requests'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchHrisTimeOffRequestsIdKey() {
  return ['hris', '/hris/time-off-requests/{id}', 'PATCH'] as const
}

export function usePatchHrisTimeOffRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.hris)['time-off-requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchHrisTimeOffRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.hris)['time-off-requests']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hris['time-off-requests'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
