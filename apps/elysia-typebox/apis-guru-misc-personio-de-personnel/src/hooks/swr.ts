import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCompanyKey() {
  return ['company'] as const
}

export function getGetCompanyAttendancesKey(
  options: Parameters<typeof client.company.attendances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/attendances', keyArgs] as const
}

export function useGetCompanyAttendances<
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.company.attendances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.company.attendances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyAttendancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.company.attendances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company.attendances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompanyAttendances<
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.company.attendances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.company.attendances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyAttendancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.company.attendances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company.attendances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompanyAttendancesKey() {
  return ['company', '/company/attendances', 'POST'] as const
}

export function usePostCompanyAttendances<
  TError = Exclude<Awaited<ReturnType<typeof client.company.attendances.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.company.attendances.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.company.attendances.post>[0]
      options?: Parameters<typeof client.company.attendances.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompanyAttendancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.company.attendances.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.company.attendances.post>[0]
        options?: Parameters<typeof client.company.attendances.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.company.attendances.post>[0]
            options?: Parameters<typeof client.company.attendances.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.company.attendances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCompanyAttendancesIdKey() {
  return ['company', '/company/attendances/{id}', 'DELETE'] as const
}

export function useDeleteCompanyAttendancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.company.attendances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.company.attendances>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCompanyAttendancesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.company.attendances>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.company.attendances>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.company
          .attendances(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCompanyAttendancesIdKey() {
  return ['company', '/company/attendances/{id}', 'PATCH'] as const
}

export function usePatchCompanyAttendancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.attendances>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.company.attendances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.company.attendances>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.company.attendances>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.company.attendances>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompanyAttendancesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.company.attendances>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.company.attendances>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.company.attendances>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.company.attendances>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.company.attendances>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.company
          .attendances(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompanyEmployeesKey() {
  return ['company', '/company/employees'] as const
}

export function useGetCompanyEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.company.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.company.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCompanyEmployeesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.company.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompanyEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.company.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.company.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCompanyEmployeesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.company.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompanyEmployeesKey() {
  return ['company', '/company/employees', 'POST'] as const
}

export function usePostCompanyEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.company.employees.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.company.employees.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.company.employees.post>[0]
      options?: Parameters<typeof client.company.employees.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompanyEmployeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.company.employees.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.company.employees.post>[0]
        options?: Parameters<typeof client.company.employees.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.company.employees.post>[0]
            options?: Parameters<typeof client.company.employees.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.company.employees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompanyEmployeesEmployeeIdKey(
  params: Parameters<typeof client.company.employees>[0],
) {
  return ['company', '/company/employees/{employee_id}', params] as const
}

export function useGetCompanyEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.company.employees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.company.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyEmployeesEmployeeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompanyEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.company.employees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.company.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyEmployeesEmployeeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.company.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompanyEmployeesEmployeeIdProfilePictureWidthKey(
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

export function useGetCompanyEmployeesEmployeeIdProfilePictureWidth<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyEmployeesEmployeeIdProfilePictureWidthKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company
          .employees(params)
          ['profile-picture'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompanyEmployeesEmployeeIdProfilePictureWidth<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyEmployeesEmployeeIdProfilePictureWidthKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.company.employees>['profile-picture']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company
          .employees(params)
          ['profile-picture'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompanyTimeOffTypesKey(
  options?: Parameters<(typeof client.company)['time-off-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/time-off-types', keyArgs] as const
}

export function useGetCompanyTimeOffTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.company)['time-off-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyTimeOffTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company['time-off-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompanyTimeOffTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.company)['time-off-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyTimeOffTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.company)['time-off-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company['time-off-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompanyTimeOffsKey(
  options?: Parameters<(typeof client.company)['time-offs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/time-offs', keyArgs] as const
}

export function useGetCompanyTimeOffs<
  TError = Exclude<Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.company)['time-offs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyTimeOffsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company['time-offs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompanyTimeOffs<
  TError = Exclude<Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.company)['time-offs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyTimeOffsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.company)['time-offs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company['time-offs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompanyTimeOffsKey() {
  return ['company', '/company/time-offs', 'POST'] as const
}

export function usePostCompanyTimeOffs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.company)['time-offs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.company)['time-offs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.company)['time-offs']['post']>[0]
      options?: Parameters<(typeof client.company)['time-offs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompanyTimeOffsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.company)['time-offs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.company)['time-offs']['post']>[0]
        options?: Parameters<(typeof client.company)['time-offs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.company)['time-offs']['post']>[0]
            options?: Parameters<(typeof client.company)['time-offs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.company['time-offs'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompanyTimeOffsIdKey(
  params: Parameters<(typeof client.company)['time-offs']>[0],
) {
  return ['company', '/company/time-offs/{id}', params] as const
}

export function useGetCompanyTimeOffsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.company)['time-offs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyTimeOffsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company['time-offs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompanyTimeOffsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.company)['time-offs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompanyTimeOffsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.company['time-offs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCompanyTimeOffsIdKey() {
  return ['company', '/company/time-offs/{id}', 'DELETE'] as const
}

export function useDeleteCompanyTimeOffsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.company)['time-offs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCompanyTimeOffsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.company)['time-offs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.company)['time-offs']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.company['time-offs'](params).delete(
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
