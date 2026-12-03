import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2ControllerDebuggeesRegisterKey() {
  return ['v2', '/v2/controller/debuggees/register', 'POST'] as const
}

export function usePostV2ControllerDebuggeesRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.controller.debuggees.register.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.controller.debuggees.register.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.controller.debuggees.register.post>[0]
      options?: Parameters<typeof client.v2.controller.debuggees.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ControllerDebuggeesRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.controller.debuggees.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.controller.debuggees.register.post>[0]
        options?: Parameters<typeof client.v2.controller.debuggees.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.controller.debuggees.register.post>[0]
            options?: Parameters<typeof client.v2.controller.debuggees.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.controller.debuggees.register.post(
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

export function getGetV2ControllerDebuggeesDebuggeeIdBreakpointsKey(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  options?: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/controller/debuggees/{debuggeeId}/breakpoints', params, keyArgs] as const
}

export function useGetV2ControllerDebuggeesDebuggeeIdBreakpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ControllerDebuggeesDebuggeeIdBreakpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.controller
          .debuggees(params)
          .breakpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ControllerDebuggeesDebuggeeIdBreakpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ControllerDebuggeesDebuggeeIdBreakpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.controller
          .debuggees(params)
          .breakpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ControllerDebuggeesDebuggeeIdBreakpointsIdKey() {
  return ['v2', '/v2/controller/debuggees/{debuggeeId}/breakpoints/{id}', 'PUT'] as const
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
>(
  params: Parameters<typeof client.v2.controller.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ControllerDebuggeesDebuggeeIdBreakpointsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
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
              ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.controller.debuggees>['breakpoints']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.controller
          .debuggees(params)
          .breakpoints(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DebuggerDebuggeesKey(
  options?: Parameters<typeof client.v2.debugger.debuggees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/debugger/debuggees', keyArgs] as const
}

export function useGetV2DebuggerDebuggees<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.debugger.debuggees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DebuggerDebuggeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.debugger.debuggees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DebuggerDebuggees<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.debugger.debuggees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DebuggerDebuggeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.debugger.debuggees.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.debugger.debuggees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DebuggerDebuggeesDebuggeeIdBreakpointsKey(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  options?: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/debugger/debuggees/{debuggeeId}/breakpoints', params, keyArgs] as const
}

export function useGetV2DebuggerDebuggeesDebuggeeIdBreakpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DebuggerDebuggeesDebuggeeIdBreakpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.debugger
          .debuggees(params)
          .breakpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DebuggerDebuggeesDebuggeeIdBreakpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DebuggerDebuggeesDebuggeeIdBreakpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.debugger
          .debuggees(params)
          .breakpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DebuggerDebuggeesDebuggeeIdBreakpointsSetKey() {
  return ['v2', '/v2/debugger/debuggees/{debuggeeId}/breakpoints/set', 'POST'] as const
}

export function usePostV2DebuggerDebuggeesDebuggeeIdBreakpointsSet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DebuggerDebuggeesDebuggeeIdBreakpointsSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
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
              ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']['set']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.debugger
          .debuggees(params)
          .breakpoints.set.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdKey(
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

export function useGetV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.debugger
          .debuggees(params)
          .breakpoints(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.debugger
          .debuggees(params)
          .breakpoints(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdKey() {
  return ['v2', '/v2/debugger/debuggees/{debuggeeId}/breakpoints/{breakpointId}', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v2.debugger.debuggees>[0],
  params2: Parameters<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.debugger.debuggees>['breakpoints']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.debugger
          .debuggees(params)
          .breakpoints(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
