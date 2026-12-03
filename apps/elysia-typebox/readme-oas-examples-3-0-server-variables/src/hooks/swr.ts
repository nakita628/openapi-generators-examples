import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getComboKey() {
  return ['combo'] as const
}

export function getGlobalKey() {
  return ['global'] as const
}

export function getOperationKey() {
  return ['operation'] as const
}

export function getPathKey() {
  return ['path'] as const
}

export function getPostGlobalKey() {
  return ['global', '/global', 'POST'] as const
}

export function usePostGlobal<
  TError = Exclude<Awaited<ReturnType<typeof client.global.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.global.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.global.post>[0]
      options?: Parameters<typeof client.global.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.global.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.global.post>[0]
        options?: Parameters<typeof client.global.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.global.post>[0]
            options?: Parameters<typeof client.global.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.global.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOperationKey() {
  return ['operation', '/operation', 'POST'] as const
}

export function usePostOperation<
  TError = Exclude<Awaited<ReturnType<typeof client.operation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.operation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.operation.post>[0]
      options?: Parameters<typeof client.operation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOperationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.operation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.operation.post>[0]
        options?: Parameters<typeof client.operation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.operation.post>[0]
            options?: Parameters<typeof client.operation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.operation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutPathKey() {
  return ['path', '/path', 'PUT'] as const
}

export function usePutPath<
  TError = Exclude<Awaited<ReturnType<typeof client.path.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.path.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.path.put>[0]
      options?: Parameters<typeof client.path.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.path.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.path.put>[0]
        options?: Parameters<typeof client.path.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.path.put>[0]
            options?: Parameters<typeof client.path.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.path.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutComboKey() {
  return ['combo', '/combo', 'PUT'] as const
}

export function usePutCombo<
  TError = Exclude<Awaited<ReturnType<typeof client.combo.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.combo.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.combo.put>[0]
      options?: Parameters<typeof client.combo.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutComboKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.combo.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.combo.put>[0]
        options?: Parameters<typeof client.combo.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.combo.put>[0]
            options?: Parameters<typeof client.combo.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.combo.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
