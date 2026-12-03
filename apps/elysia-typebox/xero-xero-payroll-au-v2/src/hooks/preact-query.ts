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

export function getTimesheetsKey() {
  return ['Timesheets'] as const
}

export function getTimesheetsQueryKey(options?: Parameters<typeof client.Timesheets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Timesheets', '/Timesheets', keyArgs] as const
}

export function getTimesheetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.get>>['error'], null>,
>(options?: Parameters<typeof client.Timesheets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimesheetsQueryKey>
  >({
    queryKey: getTimesheetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Timesheets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimesheets<
  TData = Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Timesheets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTimesheetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimesheets<
  TData = Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Timesheets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTimesheetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTimesheetsMutationKey() {
  return ['Timesheets', '/Timesheets', 'POST'] as const
}

export function getPostTimesheetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Timesheets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Timesheets.post>[0]
      options?: Parameters<typeof client.Timesheets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheets<
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Timesheets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Timesheets.post>[0]
          options?: Parameters<typeof client.Timesheets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTimesheetsTimesheetIDQueryKey(params: Parameters<typeof client.Timesheets>[0]) {
  return ['Timesheets', '/Timesheets/{TimesheetID}', params] as const
}

export function getTimesheetsTimesheetIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: Parameters<ReturnType<typeof client.Timesheets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimesheetsTimesheetIDQueryKey>
  >({
    queryKey: getTimesheetsTimesheetIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Timesheets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTimesheetsTimesheetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetsTimesheetIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Timesheets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTimesheetsTimesheetIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimesheetsTimesheetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetsTimesheetIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Timesheets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTimesheetsTimesheetIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTimesheetsTimesheetIDMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}', 'DELETE'] as const
}

export function getDeleteTimesheetsTimesheetIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Timesheets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTimesheetsTimesheetIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTimesheetsTimesheetID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTimesheetsTimesheetIDMutationOptions<TError, TOnMutateResult>(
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

export function getPostTimesheetsTimesheetIDLinesMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Lines', 'POST'] as const
}

export function getPostTimesheetsTimesheetIDLinesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Timesheets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetsTimesheetIDLinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).Lines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheetsTimesheetIDLines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetsTimesheetIDLinesMutationOptions<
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

export function getPostTimesheetsTimesheetIDApproveMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Approve', 'POST'] as const
}

export function getPostTimesheetsTimesheetIDApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Timesheets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetsTimesheetIDApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).Approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheetsTimesheetIDApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetsTimesheetIDApproveMutationOptions<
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

export function getPostTimesheetsTimesheetIDRevertToDraftMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/RevertToDraft', 'POST'] as const
}

export function getPostTimesheetsTimesheetIDRevertToDraftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Timesheets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetsTimesheetIDRevertToDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).RevertToDraft.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheetsTimesheetIDRevertToDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetsTimesheetIDRevertToDraftMutationOptions<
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

export function getPutTimesheetsTimesheetIDLinesTimesheetLineIDMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}', 'PUT'] as const
}

export function getPutTimesheetsTimesheetIDLinesTimesheetLineIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTimesheetsTimesheetIDLinesTimesheetLineIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).Lines(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTimesheetsTimesheetIDLinesTimesheetLineID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTimesheetsTimesheetIDLinesTimesheetLineIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}', 'DELETE'] as const
}

export function getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).Lines(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTimesheetsTimesheetIDLinesTimesheetLineID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
