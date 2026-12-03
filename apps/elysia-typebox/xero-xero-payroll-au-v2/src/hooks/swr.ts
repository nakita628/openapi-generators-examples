import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTimesheetsKey() {
  return ['Timesheets'] as const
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

export function getDeleteTimesheetsTimesheetIDKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}', 'DELETE'] as const
}

export function useDeleteTimesheetsTimesheetID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTimesheetsTimesheetIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Timesheets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTimesheetsTimesheetIDLinesKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Lines', 'POST'] as const
}

export function usePostTimesheetsTimesheetIDLines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTimesheetsTimesheetIDLinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Timesheets(params).Lines.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTimesheetsTimesheetIDApproveKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Approve', 'POST'] as const
}

export function usePostTimesheetsTimesheetIDApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTimesheetsTimesheetIDApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Timesheets(params).Approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTimesheetsTimesheetIDRevertToDraftKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/RevertToDraft', 'POST'] as const
}

export function usePostTimesheetsTimesheetIDRevertToDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTimesheetsTimesheetIDRevertToDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Timesheets(params)
          .RevertToDraft.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTimesheetsTimesheetIDLinesTimesheetLineIDKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}', 'PUT'] as const
}

export function usePutTimesheetsTimesheetIDLinesTimesheetLineID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTimesheetsTimesheetIDLinesTimesheetLineIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Timesheets(params)
          .Lines(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}', 'DELETE'] as const
}

export function useDeleteTimesheetsTimesheetIDLinesTimesheetLineID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Timesheets(params)
          .Lines(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
