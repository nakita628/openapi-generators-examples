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

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2ControllerDebuggeesRegisterMutationKey() {
  return ['v2', '/v2/controller/debuggees/register', 'POST'] as const
}

export function getPostV2ControllerDebuggeesRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.controller.debuggees.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.controller.debuggees.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.controller.debuggees.register.post>[0]
      options?: Parameters<typeof client.v2.controller.debuggees.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ControllerDebuggeesRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.controller.debuggees.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ControllerDebuggeesRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.controller.debuggees.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.controller.debuggees.register.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.controller.debuggees.register.post>[0]
          options?: Parameters<typeof client.v2.controller.debuggees.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ControllerDebuggeesRegisterMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryKey(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  options?: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/controller/debuggees/{debuggeeId}/breakpoints', params, keyArgs] as const
}

export function getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  options?: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryKey>
  >({
    queryKey: getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.controller
        .debuggees(params)
        .breakpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ControllerDebuggeesDebuggeeIdBreakpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ControllerDebuggeesDebuggeeIdBreakpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ControllerDebuggeesDebuggeeIdBreakpointsIdMutationKey() {
  return ['v2', '/v2/controller/debuggees/{debuggeeId}/breakpoints/{id}', 'PUT'] as const
}

export function getPutV2ControllerDebuggeesDebuggeeIdBreakpointsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ControllerDebuggeesDebuggeeIdBreakpointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.controller
        .debuggees(params)
        .breakpoints(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ControllerDebuggeesDebuggeeIdBreakpointsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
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
  const mutationDefaults = getPutV2ControllerDebuggeesDebuggeeIdBreakpointsIdMutationOptions<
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

export function getV2DebuggerDebuggeesQueryKey(
  options?: Parameters<typeof client.v2.debugger.debuggees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/debugger/debuggees', keyArgs] as const
}

export function getV2DebuggerDebuggeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.debugger.debuggees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2DebuggerDebuggeesQueryKey>
  >({
    queryKey: getV2DebuggerDebuggeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.debugger.debuggees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DebuggerDebuggees<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DebuggerDebuggeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.debugger.debuggees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DebuggerDebuggeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2DebuggerDebuggees<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DebuggerDebuggeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.debugger.debuggees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DebuggerDebuggeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryKey(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  options?: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/debugger/debuggees/{debuggeeId}/breakpoints', params, keyArgs] as const
}

export function getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  options?: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryKey>
  >({
    queryKey: getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.debugger
        .debuggees(params)
        .breakpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DebuggerDebuggeesDebuggeeIdBreakpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DebuggerDebuggeesDebuggeeIdBreakpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2DebuggerDebuggeesDebuggeeIdBreakpointsSetMutationKey() {
  return ['v2', '/v2/debugger/debuggees/{debuggeeId}/breakpoints/set', 'POST'] as const
}

export function getPostV2DebuggerDebuggeesDebuggeeIdBreakpointsSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.debugger.debuggees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DebuggerDebuggeesDebuggeeIdBreakpointsSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.debugger
        .debuggees(params)
        .breakpoints.set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DebuggerDebuggeesDebuggeeIdBreakpointsSet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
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
  const mutationDefaults = getPostV2DebuggerDebuggeesDebuggeeIdBreakpointsSetMutationOptions<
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

export function getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryKey(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/debugger/debuggees/{debuggeeId}/breakpoints/{breakpointId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryKey>
  >({
    queryKey: getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.debugger
        .debuggees(params)
        .breakpoints(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdMutationKey() {
  return ['v2', '/v2/debugger/debuggees/{debuggeeId}/breakpoints/{breakpointId}', 'DELETE'] as const
}

export function getDeleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.debugger
        .debuggees(params)
        .breakpoints(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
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
  const mutationDefaults =
    getDeleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdMutationOptions<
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
