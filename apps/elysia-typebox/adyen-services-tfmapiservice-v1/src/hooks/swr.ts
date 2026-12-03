import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAssignTerminalsKey() {
  return ['assignTerminals'] as const
}

export function getFindTerminalKey() {
  return ['findTerminal'] as const
}

export function getGetStoresUnderAccountKey() {
  return ['getStoresUnderAccount'] as const
}

export function getGetTerminalDetailsKey() {
  return ['getTerminalDetails'] as const
}

export function getGetTerminalsUnderAccountKey() {
  return ['getTerminalsUnderAccount'] as const
}

export function getPostAssignTerminalsKey() {
  return ['assignTerminals', '/assignTerminals', 'POST'] as const
}

export function usePostAssignTerminals<
  TError = Exclude<Awaited<ReturnType<typeof client.assignTerminals.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assignTerminals.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assignTerminals.post>[0]
      options?: Parameters<typeof client.assignTerminals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssignTerminalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assignTerminals.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assignTerminals.post>[0]
        options?: Parameters<typeof client.assignTerminals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assignTerminals.post>[0]
            options?: Parameters<typeof client.assignTerminals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assignTerminals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFindTerminalKey() {
  return ['findTerminal', '/findTerminal', 'POST'] as const
}

export function usePostFindTerminal<
  TError = Exclude<Awaited<ReturnType<typeof client.findTerminal.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.findTerminal.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.findTerminal.post>[0]
      options?: Parameters<typeof client.findTerminal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFindTerminalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.findTerminal.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.findTerminal.post>[0]
        options?: Parameters<typeof client.findTerminal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.findTerminal.post>[0]
            options?: Parameters<typeof client.findTerminal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.findTerminal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetStoresUnderAccountKey() {
  return ['getStoresUnderAccount', '/getStoresUnderAccount', 'POST'] as const
}

export function usePostGetStoresUnderAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.getStoresUnderAccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getStoresUnderAccount.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getStoresUnderAccount.post>[0]
      options?: Parameters<typeof client.getStoresUnderAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetStoresUnderAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getStoresUnderAccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getStoresUnderAccount.post>[0]
        options?: Parameters<typeof client.getStoresUnderAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getStoresUnderAccount.post>[0]
            options?: Parameters<typeof client.getStoresUnderAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getStoresUnderAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTerminalDetailsKey() {
  return ['getTerminalDetails', '/getTerminalDetails', 'POST'] as const
}

export function usePostGetTerminalDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.getTerminalDetails.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getTerminalDetails.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getTerminalDetails.post>[0]
      options?: Parameters<typeof client.getTerminalDetails.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTerminalDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getTerminalDetails.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getTerminalDetails.post>[0]
        options?: Parameters<typeof client.getTerminalDetails.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getTerminalDetails.post>[0]
            options?: Parameters<typeof client.getTerminalDetails.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getTerminalDetails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTerminalsUnderAccountKey() {
  return ['getTerminalsUnderAccount', '/getTerminalsUnderAccount', 'POST'] as const
}

export function usePostGetTerminalsUnderAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.getTerminalsUnderAccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getTerminalsUnderAccount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getTerminalsUnderAccount.post>[0]
      options?: Parameters<typeof client.getTerminalsUnderAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTerminalsUnderAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getTerminalsUnderAccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getTerminalsUnderAccount.post>[0]
        options?: Parameters<typeof client.getTerminalsUnderAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getTerminalsUnderAccount.post>[0]
            options?: Parameters<typeof client.getTerminalsUnderAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getTerminalsUnderAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
