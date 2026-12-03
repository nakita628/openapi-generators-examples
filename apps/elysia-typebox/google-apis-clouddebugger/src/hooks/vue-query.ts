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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.controller.debuggees>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/controller/debuggees/{debuggeeId}/breakpoints',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.controller.debuggees>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.controller
        .debuggees(toValue(params))
        .breakpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.controller.debuggees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2ControllerDebuggeesDebuggeeIdBreakpointsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.controller
          .debuggees(toValue(params))
          .breakpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.controller.debuggees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>[0]
  >,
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
        .debuggees(toValue(params))
        .breakpoints(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.controller.debuggees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2DebuggerDebuggeesQueryOptions(
  options?: Parameters<typeof client.v2.debugger.debuggees.get>[0],
) {
  return {
    queryKey: getV2DebuggerDebuggeesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.debugger.debuggees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DebuggerDebuggeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.debugger.debuggees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DebuggerDebuggeesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.debugger.debuggees.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/debugger/debuggees/{debuggeeId}/breakpoints',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.debugger
        .debuggees(toValue(params))
        .breakpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2DebuggerDebuggeesDebuggeeIdBreakpointsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.debugger
          .debuggees(toValue(params))
          .breakpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>) {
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
        .debuggees(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/debugger/debuggees/{debuggeeId}/breakpoints/{breakpointId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.debugger
        .debuggees(toValue(params))
        .breakpoints(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.debugger
          .debuggees(toValue(params))
          .breakpoints(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0]
  >,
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
        .debuggees(toValue(params))
        .breakpoints(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.debugger.debuggees>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
