import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetEmployeesKey(options?: Parameters<typeof client.Employees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Employees', '/Employees', keyArgs] as const
}

export function useGetEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.Employees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.Employees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEmployeesKey() {
  return ['Employees', '/Employees', 'POST'] as const
}

export function usePostEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.Employees.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Employees.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Employees.post>[0]
      options?: Parameters<typeof client.Employees.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmployeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Employees.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Employees.post>[0]
        options?: Parameters<typeof client.Employees.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Employees.post>[0]
            options?: Parameters<typeof client.Employees.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Employees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmployeesEmployeeIDKey(params: Parameters<typeof client.Employees>[0]) {
  return ['Employees', '/Employees/{EmployeeID}', params] as const
}

export function useGetEmployeesEmployeeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmployeesEmployeeIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmployeesEmployeeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Employees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmployeesEmployeeIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Employees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEmployeesEmployeeIDKey() {
  return ['Employees', '/Employees/{EmployeeID}', 'POST'] as const
}

export function usePostEmployeesEmployeeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Employees>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Employees>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Employees>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmployeesEmployeeIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Employees>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Employees>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Employees>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Employees>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Employees>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Employees(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLeaveApplicationsKey(
  options?: Parameters<typeof client.LeaveApplications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LeaveApplications', '/LeaveApplications', keyArgs] as const
}

export function useGetLeaveApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LeaveApplications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LeaveApplications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeaveApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LeaveApplications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LeaveApplications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLeaveApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LeaveApplications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LeaveApplications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeaveApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LeaveApplications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LeaveApplications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLeaveApplicationsKey() {
  return ['LeaveApplications', '/LeaveApplications', 'POST'] as const
}

export function usePostLeaveApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.LeaveApplications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.LeaveApplications.post>[0]
      options?: Parameters<typeof client.LeaveApplications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLeaveApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.LeaveApplications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.LeaveApplications.post>[0]
        options?: Parameters<typeof client.LeaveApplications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.LeaveApplications.post>[0]
            options?: Parameters<typeof client.LeaveApplications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.LeaveApplications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLeaveApplicationsV2Key(
  options?: Parameters<typeof client.LeaveApplications.v2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LeaveApplications', '/LeaveApplications/v2', keyArgs] as const
}

export function useGetLeaveApplicationsV2<
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LeaveApplications.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeaveApplicationsV2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LeaveApplications.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLeaveApplicationsV2<
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LeaveApplications.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeaveApplicationsV2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LeaveApplications.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLeaveApplicationsLeaveApplicationIDKey(
  params: Parameters<typeof client.LeaveApplications>[0],
) {
  return ['LeaveApplications', '/LeaveApplications/{LeaveApplicationID}', params] as const
}

export function useGetLeaveApplicationsLeaveApplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LeaveApplications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeaveApplicationsLeaveApplicationIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LeaveApplications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLeaveApplicationsLeaveApplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LeaveApplications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeaveApplicationsLeaveApplicationIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LeaveApplications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLeaveApplicationsLeaveApplicationIDKey() {
  return ['LeaveApplications', '/LeaveApplications/{LeaveApplicationID}', 'POST'] as const
}

export function usePostLeaveApplicationsLeaveApplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[0]
        options?: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLeaveApplicationsLeaveApplicationIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[0]
        options?: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[0]
            options?: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.LeaveApplications(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLeaveApplicationsLeaveApplicationIDApproveKey() {
  return ['LeaveApplications', '/LeaveApplications/{LeaveApplicationID}/approve', 'POST'] as const
}

export function usePostLeaveApplicationsLeaveApplicationIDApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['approve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLeaveApplicationsLeaveApplicationIDApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .LeaveApplications(params)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLeaveApplicationsLeaveApplicationIDRejectKey() {
  return ['LeaveApplications', '/LeaveApplications/{LeaveApplicationID}/reject', 'POST'] as const
}

export function usePostLeaveApplicationsLeaveApplicationIDReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['reject']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLeaveApplicationsLeaveApplicationIDRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .LeaveApplications(params)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPayItemsKey(options?: Parameters<typeof client.PayItems.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PayItems', '/PayItems', keyArgs] as const
}

export function useGetPayItems<
  TError = Exclude<Awaited<ReturnType<typeof client.PayItems.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PayItems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPayItems<
  TError = Exclude<Awaited<ReturnType<typeof client.PayItems.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PayItems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPayItemsKey() {
  return ['PayItems', '/PayItems', 'POST'] as const
}

export function usePostPayItems<
  TError = Exclude<Awaited<ReturnType<typeof client.PayItems.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PayItems.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PayItems.post>[0]
      options?: Parameters<typeof client.PayItems.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPayItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PayItems.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PayItems.post>[0]
        options?: Parameters<typeof client.PayItems.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PayItems.post>[0]
            options?: Parameters<typeof client.PayItems.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PayItems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPayrollCalendarsKey(
  options?: Parameters<typeof client.PayrollCalendars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PayrollCalendars', '/PayrollCalendars', keyArgs] as const
}

export function useGetPayrollCalendars<
  TError = Exclude<Awaited<ReturnType<typeof client.PayrollCalendars.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PayrollCalendars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayrollCalendarsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayrollCalendars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPayrollCalendars<
  TError = Exclude<Awaited<ReturnType<typeof client.PayrollCalendars.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PayrollCalendars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayrollCalendarsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayrollCalendars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPayrollCalendarsKey() {
  return ['PayrollCalendars', '/PayrollCalendars', 'POST'] as const
}

export function usePostPayrollCalendars<
  TError = Exclude<Awaited<ReturnType<typeof client.PayrollCalendars.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PayrollCalendars.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PayrollCalendars.post>[0]
      options?: Parameters<typeof client.PayrollCalendars.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPayrollCalendarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PayrollCalendars.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PayrollCalendars.post>[0]
        options?: Parameters<typeof client.PayrollCalendars.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PayrollCalendars.post>[0]
            options?: Parameters<typeof client.PayrollCalendars.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PayrollCalendars.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPayrollCalendarsPayrollCalendarIDKey(
  params: Parameters<typeof client.PayrollCalendars>[0],
) {
  return ['PayrollCalendars', '/PayrollCalendars/{PayrollCalendarID}', params] as const
}

export function useGetPayrollCalendarsPayrollCalendarID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PayrollCalendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PayrollCalendars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayrollCalendarsPayrollCalendarIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayrollCalendars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPayrollCalendarsPayrollCalendarID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PayrollCalendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PayrollCalendars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayrollCalendarsPayrollCalendarIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayrollCalendars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPayRunsKey(options?: Parameters<typeof client.PayRuns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PayRuns', '/PayRuns', keyArgs] as const
}

export function useGetPayRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.PayRuns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PayRuns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPayRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.PayRuns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.PayRuns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPayRunsKey() {
  return ['PayRuns', '/PayRuns', 'POST'] as const
}

export function usePostPayRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.PayRuns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PayRuns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PayRuns.post>[0]
      options?: Parameters<typeof client.PayRuns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPayRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PayRuns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PayRuns.post>[0]
        options?: Parameters<typeof client.PayRuns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PayRuns.post>[0]
            options?: Parameters<typeof client.PayRuns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PayRuns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPayRunsPayRunIDKey(params: Parameters<typeof client.PayRuns>[0]) {
  return ['PayRuns', '/PayRuns/{PayRunID}', params] as const
}

export function useGetPayRunsPayRunID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.PayRuns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PayRuns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayRunsPayRunIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayRuns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPayRunsPayRunID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.PayRuns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.PayRuns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayRunsPayRunIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.PayRuns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPayRunsPayRunIDKey() {
  return ['PayRuns', '/PayRuns/{PayRunID}', 'POST'] as const
}

export function usePostPayRunsPayRunID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.PayRuns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayRuns>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.PayRuns>['post']>[0]
        options?: Parameters<ReturnType<typeof client.PayRuns>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPayRunsPayRunIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.PayRuns>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.PayRuns>['post']>[0]
        options?: Parameters<ReturnType<typeof client.PayRuns>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.PayRuns>['post']>[0]
            options?: Parameters<ReturnType<typeof client.PayRuns>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.PayRuns(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPayslipPayslipIDKey(params: Parameters<typeof client.Payslip>[0]) {
  return ['Payslip', '/Payslip/{PayslipID}', params] as const
}

export function useGetPayslipPayslipID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payslip>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Payslip>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayslipPayslipIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Payslip(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPayslipPayslipID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payslip>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Payslip>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPayslipPayslipIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Payslip(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPayslipPayslipIDKey() {
  return ['Payslip', '/Payslip/{PayslipID}', 'POST'] as const
}

export function usePostPayslipPayslipID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Payslip>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payslip>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Payslip>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Payslip>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPayslipPayslipIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Payslip>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Payslip>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Payslip>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Payslip>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Payslip>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Payslip(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsKey() {
  return ['Settings', '/Settings'] as const
}

export function useGetSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSuperfundsKey(options?: Parameters<typeof client.Superfunds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Superfunds', '/Superfunds', keyArgs] as const
}

export function useGetSuperfunds<
  TError = Exclude<Awaited<ReturnType<typeof client.Superfunds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Superfunds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuperfundsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Superfunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuperfunds<
  TError = Exclude<Awaited<ReturnType<typeof client.Superfunds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Superfunds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuperfundsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Superfunds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSuperfundsKey() {
  return ['Superfunds', '/Superfunds', 'POST'] as const
}

export function usePostSuperfunds<
  TError = Exclude<Awaited<ReturnType<typeof client.Superfunds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Superfunds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Superfunds.post>[0]
      options?: Parameters<typeof client.Superfunds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSuperfundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Superfunds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Superfunds.post>[0]
        options?: Parameters<typeof client.Superfunds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Superfunds.post>[0]
            options?: Parameters<typeof client.Superfunds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Superfunds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuperfundsSuperFundIDKey(params: Parameters<typeof client.Superfunds>[0]) {
  return ['Superfunds', '/Superfunds/{SuperFundID}', params] as const
}

export function useGetSuperfundsSuperFundID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Superfunds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Superfunds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuperfundsSuperFundIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Superfunds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuperfundsSuperFundID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Superfunds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Superfunds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuperfundsSuperFundIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Superfunds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSuperfundsSuperFundIDKey() {
  return ['Superfunds', '/Superfunds/{SuperFundID}', 'POST'] as const
}

export function usePostSuperfundsSuperFundID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Superfunds>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Superfunds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Superfunds>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Superfunds>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Superfunds>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSuperfundsSuperFundIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Superfunds>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Superfunds>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Superfunds>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Superfunds>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Superfunds>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Superfunds(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuperfundProductsKey(
  options?: Parameters<typeof client.SuperfundProducts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['SuperfundProducts', '/SuperfundProducts', keyArgs] as const
}

export function useGetSuperfundProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.SuperfundProducts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.SuperfundProducts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.SuperfundProducts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuperfundProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.SuperfundProducts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SuperfundProducts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuperfundProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.SuperfundProducts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.SuperfundProducts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.SuperfundProducts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuperfundProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.SuperfundProducts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SuperfundProducts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTimesheetsKey(options?: Parameters<typeof client.Timesheets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Timesheets', '/Timesheets', keyArgs] as const
}

export function useGetTimesheets<
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Timesheets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimesheetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Timesheets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimesheets<
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Timesheets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimesheetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Timesheets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTimesheetsKey() {
  return ['Timesheets', '/Timesheets', 'POST'] as const
}

export function usePostTimesheets<
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Timesheets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Timesheets.post>[0]
      options?: Parameters<typeof client.Timesheets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTimesheetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Timesheets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Timesheets.post>[0]
        options?: Parameters<typeof client.Timesheets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Timesheets.post>[0]
            options?: Parameters<typeof client.Timesheets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Timesheets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTimesheetsTimesheetIDKey(params: Parameters<typeof client.Timesheets>[0]) {
  return ['Timesheets', '/Timesheets/{TimesheetID}', params] as const
}

export function useGetTimesheetsTimesheetID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Timesheets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimesheetsTimesheetIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Timesheets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimesheetsTimesheetID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Timesheets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimesheetsTimesheetIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Timesheets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTimesheetsTimesheetIDKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}', 'POST'] as const
}

export function usePostTimesheetsTimesheetID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Timesheets>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTimesheetsTimesheetIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Timesheets>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Timesheets>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Timesheets>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Timesheets(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
