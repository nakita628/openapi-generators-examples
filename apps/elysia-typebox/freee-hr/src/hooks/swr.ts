import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1UsersMeKey() {
  return ['api', '/api/v1/users/me'] as const
}

export function useGetApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompaniesCompanyIdEmployeesKey(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.companies>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies/{company_id}/employees', params, keyArgs] as const
}

export function useGetApiV1CompaniesCompanyIdEmployees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.companies>['employees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesCompanyIdEmployeesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies(params).employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompaniesCompanyIdEmployees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.companies>['employees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesCompanyIdEmployeesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies(params).employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EmployeesKey(
  options: Parameters<typeof client.api.v1.employees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees', keyArgs] as const
}

export function useGetApiV1Employees<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.employees.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Employees<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.employees.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EmployeesKey() {
  return ['api', '/api/v1/employees', 'POST'] as const
}

export function usePostApiV1Employees<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.employees.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.employees.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.employees.post>[0]
      options?: Parameters<typeof client.api.v1.employees.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmployeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.employees.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.employees.post>[0]
        options?: Parameters<typeof client.api.v1.employees.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.employees.post>[0]
            options?: Parameters<typeof client.api.v1.employees.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.employees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesIdKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{id}', params, keyArgs] as const
}

export function useGetApiV1EmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesIdKey() {
  return ['api', '/api/v1/employees/{id}', 'PUT'] as const
}

export function usePutApiV1EmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.employees(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1EmployeesIdKey() {
  return ['api', '/api/v1/employees/{id}', 'DELETE'] as const
}

export function useDeleteApiV1EmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1EmployeesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.employees(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdProfileRuleKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/profile_rule', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdProfileRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdProfileRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .profile_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdProfileRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdProfileRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .profile_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdProfileRuleKey() {
  return ['api', '/api/v1/employees/{employee_id}/profile_rule', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdProfileRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdProfileRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.employees>['profile_rule']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .profile_rule.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdHealthInsuranceRuleKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/health_insurance_rule', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdHealthInsuranceRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdHealthInsuranceRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .health_insurance_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdHealthInsuranceRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdHealthInsuranceRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .health_insurance_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdHealthInsuranceRuleKey() {
  return ['api', '/api/v1/employees/{employee_id}/health_insurance_rule', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdHealthInsuranceRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdHealthInsuranceRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .health_insurance_rule.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/welfare_pension_insurance_rule',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .welfare_pension_insurance_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .welfare_pension_insurance_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleKey() {
  return ['api', '/api/v1/employees/{employee_id}/welfare_pension_insurance_rule', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .welfare_pension_insurance_rule.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdDependentRulesKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/dependent_rules', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdDependentRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdDependentRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .dependent_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdDependentRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdDependentRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .dependent_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdDependentRulesBulkUpdateKey() {
  return ['api', '/api/v1/employees/{employee_id}/dependent_rules/bulk_update', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdDependentRulesBulkUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdDependentRulesBulkUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .dependent_rules.bulk_update.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdBankAccountRuleKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/bank_account_rule', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdBankAccountRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdBankAccountRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .bank_account_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdBankAccountRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdBankAccountRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .bank_account_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdBankAccountRuleKey() {
  return ['api', '/api/v1/employees/{employee_id}/bank_account_rule', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdBankAccountRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdBankAccountRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .bank_account_rule.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdBasicPayRuleKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/basic_pay_rule', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdBasicPayRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdBasicPayRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .basic_pay_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdBasicPayRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdBasicPayRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .basic_pay_rule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdBasicPayRuleKey() {
  return ['api', '/api/v1/employees/{employee_id}/basic_pay_rule', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdBasicPayRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdBasicPayRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .basic_pay_rule.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdAllowanceRulesKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/allowance_rules', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdAllowanceRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdAllowanceRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .allowance_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdAllowanceRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdAllowanceRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .allowance_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdAllowanceRulesKey() {
  return ['api', '/api/v1/employees/{employee_id}/allowance_rules', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdAllowanceRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdAllowanceRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .allowance_rules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1EmployeesEmployeeIdAllowanceRulesIdKey() {
  return ['api', '/api/v1/employees/{employee_id}/allowance_rules/{id}', 'DELETE'] as const
}

export function useDeleteApiV1EmployeesEmployeeIdAllowanceRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1EmployeesEmployeeIdAllowanceRulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .allowance_rules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdDeductionRulesKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/deduction_rules', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdDeductionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdDeductionRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .deduction_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdDeductionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdDeductionRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .deduction_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdDeductionRulesKey() {
  return ['api', '/api/v1/employees/{employee_id}/deduction_rules', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdDeductionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdDeductionRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .deduction_rules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1EmployeesEmployeeIdDeductionRulesIdKey() {
  return ['api', '/api/v1/employees/{employee_id}/deduction_rules/{id}', 'DELETE'] as const
}

export function useDeleteApiV1EmployeesEmployeeIdDeductionRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1EmployeesEmployeeIdDeductionRulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .deduction_rules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdProfileCustomFieldsKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/profile_custom_fields', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdProfileCustomFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdProfileCustomFieldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .profile_custom_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdProfileCustomFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdProfileCustomFieldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .profile_custom_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdWorkRecordsDateKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/work_records/{date}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1EmployeesEmployeeIdWorkRecordsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdWorkRecordsDateKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .work_records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdWorkRecordsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdWorkRecordsDateKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .work_records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdWorkRecordsDateKey() {
  return ['api', '/api/v1/employees/{employee_id}/work_records/{date}', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdWorkRecordsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdWorkRecordsDateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .work_records(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1EmployeesEmployeeIdWorkRecordsDateKey() {
  return ['api', '/api/v1/employees/{employee_id}/work_records/{date}', 'DELETE'] as const
}

export function useDeleteApiV1EmployeesEmployeeIdWorkRecordsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1EmployeesEmployeeIdWorkRecordsDateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .work_records(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/work_record_summaries/{year}/{month}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .work_record_summaries(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .work_record_summaries(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthKey() {
  return [
    'api',
    '/api/v1/employees/{employee_id}/work_record_summaries/{year}/{month}',
    'PUT',
  ] as const
}

export function usePutApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .work_record_summaries(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdTimeClocksKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/time_clocks', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdTimeClocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdTimeClocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.employees(params).time_clocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdTimeClocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdTimeClocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.employees(params).time_clocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EmployeesEmployeeIdTimeClocksKey() {
  return ['api', '/api/v1/employees/{employee_id}/time_clocks', 'POST'] as const
}

export function usePostApiV1EmployeesEmployeeIdTimeClocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmployeesEmployeeIdTimeClocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.employees>['time_clocks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .time_clocks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdTimeClocksIdKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/time_clocks/{id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1EmployeesEmployeeIdTimeClocksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdTimeClocksIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .time_clocks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdTimeClocksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdTimeClocksIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .time_clocks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdTimeClocksAvailableTypesKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/time_clocks/available_types',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV1EmployeesEmployeeIdTimeClocksAvailableTypes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdTimeClocksAvailableTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .time_clocks.available_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdTimeClocksAvailableTypes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdTimeClocksAvailableTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .time_clocks.available_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdSpecialHolidaysKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/special_holidays', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdSpecialHolidays<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdSpecialHolidaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .special_holidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdSpecialHolidays<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdSpecialHolidaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .special_holidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/attendance_tag_summaries/{year}/{month}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .attendance_tag_summaries(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .attendance_tag_summaries(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthKey() {
  return [
    'api',
    '/api/v1/employees/{employee_id}/attendance_tag_summaries/{year}/{month}',
    'PUT',
  ] as const
}

export function usePutApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .attendance_tag_summaries(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdAttendanceTagsKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/attendance_tags', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdAttendanceTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdAttendanceTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .attendance_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdAttendanceTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdAttendanceTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .attendance_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdAttendanceTagsDateKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/attendance_tags/{date}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1EmployeesEmployeeIdAttendanceTagsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdAttendanceTagsDateKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .attendance_tags(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdAttendanceTagsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdAttendanceTagsDateKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .attendance_tags(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EmployeesEmployeeIdAttendanceTagsDateKey() {
  return ['api', '/api/v1/employees/{employee_id}/attendance_tags/{date}', 'PUT'] as const
}

export function usePutApiV1EmployeesEmployeeIdAttendanceTagsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EmployeesEmployeeIdAttendanceTagsDateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .employees(params)
          .attendance_tags(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SalariesEmployeePayrollStatementsKey(
  options: Parameters<typeof client.api.v1.salaries.employee_payroll_statements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/salaries/employee_payroll_statements', keyArgs] as const
}

export function useGetApiV1SalariesEmployeePayrollStatements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.salaries.employee_payroll_statements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SalariesEmployeePayrollStatementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.salaries.employee_payroll_statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SalariesEmployeePayrollStatements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.salaries.employee_payroll_statements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SalariesEmployeePayrollStatementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.salaries.employee_payroll_statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SalariesEmployeePayrollStatementsEmployeeIdKey(
  params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/salaries/employee_payroll_statements/{employee_id}',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV1SalariesEmployeePayrollStatementsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SalariesEmployeePayrollStatementsEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.salaries
          .employee_payroll_statements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SalariesEmployeePayrollStatementsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SalariesEmployeePayrollStatementsEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.salaries
          .employee_payroll_statements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkKey() {
  return [
    'api',
    '/api/v1/salaries/employee_payroll_statements/{employee_id}/remark',
    'PUT',
  ] as const
}

export function usePutApiV1SalariesEmployeePayrollStatementsEmployeeIdRemark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.salaries
          .employee_payroll_statements(params)
          .remark.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BonusesEmployeePayrollStatementsKey(
  options: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bonuses/employee_payroll_statements', keyArgs] as const
}

export function useGetApiV1BonusesEmployeePayrollStatements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BonusesEmployeePayrollStatementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.bonuses.employee_payroll_statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BonusesEmployeePayrollStatements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BonusesEmployeePayrollStatementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.bonuses.employee_payroll_statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BonusesEmployeePayrollStatementsEmployeeIdKey(
  params: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/bonuses/employee_payroll_statements/{employee_id}',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV1BonusesEmployeePayrollStatementsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BonusesEmployeePayrollStatementsEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bonuses
          .employee_payroll_statements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BonusesEmployeePayrollStatementsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BonusesEmployeePayrollStatementsEmployeeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bonuses
          .employee_payroll_statements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EmployeeGroupMembershipsKey(
  options: Parameters<typeof client.api.v1.employee_group_memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employee_group_memberships', keyArgs] as const
}

export function useGetApiV1EmployeeGroupMemberships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.employee_group_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeeGroupMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.employee_group_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeeGroupMemberships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.employee_group_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeeGroupMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.employee_group_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EmployeesEmployeeIdGroupMembershipsKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/group_memberships', params, keyArgs] as const
}

export function useGetApiV1EmployeesEmployeeIdGroupMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdGroupMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .group_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmployeesEmployeeIdGroupMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmployeesEmployeeIdGroupMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .employees(params)
          .group_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1GroupsKey(options: Parameters<typeof client.api.v1.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups', keyArgs] as const
}

export function useGetApiV1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groups.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groups.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1GroupsKey() {
  return ['api', '/api/v1/groups', 'POST'] as const
}

export function usePostApiV1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.groups.post>[0]
      options?: Parameters<typeof client.api.v1.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.groups.post>[0]
        options?: Parameters<typeof client.api.v1.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.groups.post>[0]
            options?: Parameters<typeof client.api.v1.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1GroupsIdKey() {
  return ['api', '/api/v1/groups/{id}', 'PUT'] as const
}

export function usePutApiV1GroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1GroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1GroupsIdKey() {
  return ['api', '/api/v1/groups/{id}', 'DELETE'] as const
}

export function useDeleteApiV1GroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1GroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AllowancesKey(
  options: Parameters<typeof client.api.v1.allowances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/allowances', keyArgs] as const
}

export function useGetApiV1Allowances<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allowances.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.allowances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.allowances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AllowancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.allowances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.allowances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Allowances<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allowances.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.allowances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.allowances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AllowancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.allowances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.allowances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AllowancesKey() {
  return ['api', '/api/v1/allowances', 'POST'] as const
}

export function usePostApiV1Allowances<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allowances.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.allowances.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.allowances.post>[0]
      options: Parameters<typeof client.api.v1.allowances.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AllowancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.allowances.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.allowances.post>[0]
        options: Parameters<typeof client.api.v1.allowances.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.allowances.post>[0]
            options: Parameters<typeof client.api.v1.allowances.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.allowances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AllowancesIdKey(
  params: Parameters<typeof client.api.v1.allowances>[0],
  options: Parameters<ReturnType<typeof client.api.v1.allowances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/allowances/{id}', params, keyArgs] as const
}

export function useGetApiV1AllowancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.allowances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.allowances>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AllowancesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.allowances(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AllowancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.allowances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.allowances>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AllowancesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.allowances(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DeductionsKey(
  options: Parameters<typeof client.api.v1.deductions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/deductions', keyArgs] as const
}

export function useGetApiV1Deductions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.deductions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.deductions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.deductions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DeductionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.deductions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.deductions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Deductions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.deductions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.deductions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.deductions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DeductionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.deductions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.deductions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DeductionsKey() {
  return ['api', '/api/v1/deductions', 'POST'] as const
}

export function usePostApiV1Deductions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.deductions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.deductions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.deductions.post>[0]
      options: Parameters<typeof client.api.v1.deductions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DeductionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.deductions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.deductions.post>[0]
        options: Parameters<typeof client.api.v1.deductions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.deductions.post>[0]
            options: Parameters<typeof client.api.v1.deductions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.deductions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DeductionsIdKey(
  params: Parameters<typeof client.api.v1.deductions>[0],
  options: Parameters<ReturnType<typeof client.api.v1.deductions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/deductions/{id}', params, keyArgs] as const
}

export function useGetApiV1DeductionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.deductions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.deductions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DeductionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.deductions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DeductionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.deductions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.deductions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DeductionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.deductions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PositionsKey(
  options: Parameters<typeof client.api.v1.positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/positions', keyArgs] as const
}

export function useGetApiV1Positions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.positions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.positions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PositionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Positions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.positions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.positions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PositionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PositionsKey() {
  return ['api', '/api/v1/positions', 'POST'] as const
}

export function usePostApiV1Positions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.positions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.positions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.positions.post>[0]
      options?: Parameters<typeof client.api.v1.positions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.positions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.positions.post>[0]
        options?: Parameters<typeof client.api.v1.positions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.positions.post>[0]
            options?: Parameters<typeof client.api.v1.positions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.positions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1PositionsIdKey() {
  return ['api', '/api/v1/positions/{id}', 'PUT'] as const
}

export function usePutApiV1PositionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.positions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PositionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.positions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1PositionsIdKey() {
  return ['api', '/api/v1/positions/{id}', 'DELETE'] as const
}

export function useDeleteApiV1PositionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.positions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1PositionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.positions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApprovalRequestsMonthlyAttendancesKey(
  options: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/monthly_attendances', keyArgs] as const
}

export function useGetApiV1ApprovalRequestsMonthlyAttendances<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsMonthlyAttendancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.monthly_attendances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsMonthlyAttendances<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsMonthlyAttendancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.monthly_attendances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsMonthlyAttendancesKey() {
  return ['api', '/api/v1/approval_requests/monthly_attendances', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsMonthlyAttendances<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsMonthlyAttendancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[0]
        options?: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[0]
            options?: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests.monthly_attendances.post(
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

export function getGetApiV1ApprovalRequestsMonthlyAttendancesIdKey(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/monthly_attendances/{id}', params, keyArgs] as const
}

export function useGetApiV1ApprovalRequestsMonthlyAttendancesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsMonthlyAttendancesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .monthly_attendances(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsMonthlyAttendancesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsMonthlyAttendancesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .monthly_attendances(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ApprovalRequestsMonthlyAttendancesIdKey() {
  return ['api', '/api/v1/approval_requests/monthly_attendances/{id}', 'PUT'] as const
}

export function usePutApiV1ApprovalRequestsMonthlyAttendancesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ApprovalRequestsMonthlyAttendancesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .monthly_attendances(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ApprovalRequestsMonthlyAttendancesIdKey() {
  return ['api', '/api/v1/approval_requests/monthly_attendances/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ApprovalRequestsMonthlyAttendancesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ApprovalRequestsMonthlyAttendancesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .monthly_attendances(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsMonthlyAttendancesIdActionsKey() {
  return ['api', '/api/v1/approval_requests/monthly_attendances/{id}/actions', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsMonthlyAttendancesIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.approval_requests.monthly_attendances
            >['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsMonthlyAttendancesIdActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.approval_requests.monthly_attendances
            >['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                typeof client.api.v1.approval_requests.monthly_attendances
              >['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.approval_requests.monthly_attendances
              >['actions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .monthly_attendances(params)
          .actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApprovalRequestsWorkTimesKey(
  options: Parameters<typeof client.api.v1.approval_requests.work_times.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/work_times', keyArgs] as const
}

export function useGetApiV1ApprovalRequestsWorkTimes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.work_times.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsWorkTimesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests.work_times.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsWorkTimes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.work_times.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsWorkTimesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests.work_times.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsWorkTimesKey() {
  return ['api', '/api/v1/approval_requests/work_times', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsWorkTimes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.approval_requests.work_times.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.work_times.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsWorkTimesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.approval_requests.work_times.post>[0]
        options?: Parameters<typeof client.api.v1.approval_requests.work_times.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.approval_requests.work_times.post>[0]
            options?: Parameters<typeof client.api.v1.approval_requests.work_times.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests.work_times.post(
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

export function getGetApiV1ApprovalRequestsWorkTimesIdKey(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/work_times/{id}', params, keyArgs] as const
}

export function useGetApiV1ApprovalRequestsWorkTimesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsWorkTimesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .work_times(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsWorkTimesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsWorkTimesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .work_times(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ApprovalRequestsWorkTimesIdKey() {
  return ['api', '/api/v1/approval_requests/work_times/{id}', 'PUT'] as const
}

export function usePutApiV1ApprovalRequestsWorkTimesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ApprovalRequestsWorkTimesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.work_times>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.work_times>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .work_times(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ApprovalRequestsWorkTimesIdKey() {
  return ['api', '/api/v1/approval_requests/work_times/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ApprovalRequestsWorkTimesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ApprovalRequestsWorkTimesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .work_times(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsWorkTimesIdActionsKey() {
  return ['api', '/api/v1/approval_requests/work_times/{id}/actions', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsWorkTimesIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsWorkTimesIdActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .work_times(params)
          .actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApprovalRequestsPaidHolidaysKey(
  options: Parameters<typeof client.api.v1.approval_requests.paid_holidays.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/paid_holidays', keyArgs] as const
}

export function useGetApiV1ApprovalRequestsPaidHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.paid_holidays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsPaidHolidaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.paid_holidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsPaidHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.paid_holidays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsPaidHolidaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.paid_holidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsPaidHolidaysKey() {
  return ['api', '/api/v1/approval_requests/paid_holidays', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsPaidHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsPaidHolidaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[0]
        options?: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[0]
            options?: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests.paid_holidays.post(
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

export function getGetApiV1ApprovalRequestsPaidHolidaysIdKey(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/paid_holidays/{id}', params, keyArgs] as const
}

export function useGetApiV1ApprovalRequestsPaidHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsPaidHolidaysIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .paid_holidays(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsPaidHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsPaidHolidaysIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .paid_holidays(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ApprovalRequestsPaidHolidaysIdKey() {
  return ['api', '/api/v1/approval_requests/paid_holidays/{id}', 'PUT'] as const
}

export function usePutApiV1ApprovalRequestsPaidHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ApprovalRequestsPaidHolidaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .paid_holidays(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ApprovalRequestsPaidHolidaysIdKey() {
  return ['api', '/api/v1/approval_requests/paid_holidays/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ApprovalRequestsPaidHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ApprovalRequestsPaidHolidaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .paid_holidays(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsPaidHolidaysIdActionsKey() {
  return ['api', '/api/v1/approval_requests/paid_holidays/{id}/actions', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsPaidHolidaysIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsPaidHolidaysIdActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .paid_holidays(params)
          .actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApprovalRequestsSpecialHolidaysKey(
  options: Parameters<typeof client.api.v1.approval_requests.special_holidays.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/special_holidays', keyArgs] as const
}

export function useGetApiV1ApprovalRequestsSpecialHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.special_holidays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsSpecialHolidaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.special_holidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsSpecialHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.special_holidays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsSpecialHolidaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.special_holidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsSpecialHolidaysKey() {
  return ['api', '/api/v1/approval_requests/special_holidays', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsSpecialHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsSpecialHolidaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[0]
        options?: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[0]
            options?: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests.special_holidays.post(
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

export function getGetApiV1ApprovalRequestsSpecialHolidaysIdKey(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/special_holidays/{id}', params, keyArgs] as const
}

export function useGetApiV1ApprovalRequestsSpecialHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsSpecialHolidaysIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .special_holidays(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsSpecialHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsSpecialHolidaysIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .special_holidays(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ApprovalRequestsSpecialHolidaysIdKey() {
  return ['api', '/api/v1/approval_requests/special_holidays/{id}', 'PUT'] as const
}

export function usePutApiV1ApprovalRequestsSpecialHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ApprovalRequestsSpecialHolidaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .special_holidays(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ApprovalRequestsSpecialHolidaysIdKey() {
  return ['api', '/api/v1/approval_requests/special_holidays/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ApprovalRequestsSpecialHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ApprovalRequestsSpecialHolidaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .special_holidays(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsSpecialHolidaysIdActionsKey() {
  return ['api', '/api/v1/approval_requests/special_holidays/{id}/actions', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsSpecialHolidaysIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsSpecialHolidaysIdActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .special_holidays(params)
          .actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApprovalRequestsOvertimeWorksKey(
  options: Parameters<typeof client.api.v1.approval_requests.overtime_works.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/overtime_works', keyArgs] as const
}

export function useGetApiV1ApprovalRequestsOvertimeWorks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.overtime_works.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsOvertimeWorksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.overtime_works.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsOvertimeWorks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.overtime_works.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsOvertimeWorksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.overtime_works.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsOvertimeWorksKey() {
  return ['api', '/api/v1/approval_requests/overtime_works', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsOvertimeWorks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsOvertimeWorksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[0]
        options?: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[0]
            options?: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests.overtime_works.post(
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

export function getGetApiV1ApprovalRequestsOvertimeWorksIdKey(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/overtime_works/{id}', params, keyArgs] as const
}

export function useGetApiV1ApprovalRequestsOvertimeWorksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsOvertimeWorksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .overtime_works(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsOvertimeWorksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsOvertimeWorksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_requests
          .overtime_works(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ApprovalRequestsOvertimeWorksIdKey() {
  return ['api', '/api/v1/approval_requests/overtime_works/{id}', 'PUT'] as const
}

export function usePutApiV1ApprovalRequestsOvertimeWorksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ApprovalRequestsOvertimeWorksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .overtime_works(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ApprovalRequestsOvertimeWorksIdKey() {
  return ['api', '/api/v1/approval_requests/overtime_works/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ApprovalRequestsOvertimeWorksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ApprovalRequestsOvertimeWorksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .overtime_works(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ApprovalRequestsOvertimeWorksIdActionsKey() {
  return ['api', '/api/v1/approval_requests/overtime_works/{id}/actions', 'POST'] as const
}

export function usePostApiV1ApprovalRequestsOvertimeWorksIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ApprovalRequestsOvertimeWorksIdActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.approval_requests
          .overtime_works(params)
          .actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ApprovalRequestsOvertimeWorksSettingKey(
  options: Parameters<typeof client.api.v1.approval_requests.overtime_works.setting.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/overtime_works/setting', keyArgs] as const
}

export function useGetApiV1ApprovalRequestsOvertimeWorksSetting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.overtime_works.setting.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsOvertimeWorksSettingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.overtime_works.setting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalRequestsOvertimeWorksSetting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_requests.overtime_works.setting.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalRequestsOvertimeWorksSettingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.approval_requests.overtime_works.setting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ApprovalFlowRoutesKey(
  options: Parameters<typeof client.api.v1.approval_flow_routes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_flow_routes', keyArgs] as const
}

export function useGetApiV1ApprovalFlowRoutes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_flow_routes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalFlowRoutesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_flow_routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalFlowRoutes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.approval_flow_routes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalFlowRoutesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_flow_routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ApprovalFlowRoutesIdKey(
  params: Parameters<typeof client.api.v1.approval_flow_routes>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_flow_routes/{id}', params, keyArgs] as const
}

export function useGetApiV1ApprovalFlowRoutesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_flow_routes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalFlowRoutesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_flow_routes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ApprovalFlowRoutesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_flow_routes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ApprovalFlowRoutesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.approval_flow_routes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1YearendAdjustmentsYearEmployeesKey(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  options: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/yearend_adjustments/{year}/employees', params, keyArgs] as const
}

export function useGetApiV1YearendAdjustmentsYearEmployees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1YearendAdjustmentsYearEmployeesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1YearendAdjustmentsYearEmployees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1YearendAdjustmentsYearEmployeesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1YearendAdjustmentsYearEmployeesEmployeeIdKey(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/employees/{employee_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1YearendAdjustmentsYearEmployeesEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1YearendAdjustmentsYearEmployeesEmployeeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .employees(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1YearendAdjustmentsYearEmployeesEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1YearendAdjustmentsYearEmployeesEmployeeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .employees(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1YearendAdjustmentsYearEmployeesEmployeeIdKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/employees/{employee_id}', 'PUT'] as const
}

export function usePutApiV1YearendAdjustmentsYearEmployeesEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1YearendAdjustmentsYearEmployeesEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .employees(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/payroll_and_bonus/{employee_id}',
    'PUT',
  ] as const
}

export function usePutApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .payroll_and_bonus(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1YearendAdjustmentsYearDependentsEmployeeIdKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/dependents/{employee_id}', 'PUT'] as const
}

export function usePutApiV1YearendAdjustmentsYearDependentsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1YearendAdjustmentsYearDependentsEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .dependents(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/previous_jobs/{employee_id}', 'PUT'] as const
}

export function usePutApiV1YearendAdjustmentsYearPreviousJobsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .previous_jobs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/previous_jobs/{employee_id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
          >['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .previous_jobs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1YearendAdjustmentsYearInsurancesEmployeeIdKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/insurances/{employee_id}', 'POST'] as const
}

export function usePostApiV1YearendAdjustmentsYearInsurancesEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1YearendAdjustmentsYearInsurancesEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .insurances(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/insurances/{employee_id}/{id}', 'PUT'] as const
}

export function usePutApiV1YearendAdjustmentsYearInsurancesEmployeeIdId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .insurances(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/insurances/{employee_id}/{id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .insurances(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/housing_loan_deductions/{employee_id}',
    'PUT',
  ] as const
}

export function usePutApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .housing_loan_deductions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1YearendAdjustmentsYearHousingLoansEmployeeIdKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/housing_loans/{employee_id}', 'POST'] as const
}

export function usePostApiV1YearendAdjustmentsYearHousingLoansEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1YearendAdjustmentsYearHousingLoansEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .housing_loans(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/housing_loans/{employee_id}/{id}',
    'PUT',
  ] as const
}

export function usePutApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .housing_loans(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/housing_loans/{employee_id}/{id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .yearend_adjustments(params)
          .housing_loans(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
