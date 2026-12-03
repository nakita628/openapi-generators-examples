import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getHooksKey() {
  return ['hooks'] as const
}

export function getPostHooksKey() {
  return ['hooks', '/hooks', 'POST'] as const
}

export function usePostHooks<
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hooks.post>[0]
      options?: Parameters<typeof client.hooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hooks.post>[0]
        options?: Parameters<typeof client.hooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hooks.post>[0]
            options?: Parameters<typeof client.hooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteHooksIdKey() {
  return ['hooks', '/hooks/{id}', 'DELETE'] as const
}

export function useDeleteHooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.hooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.hooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.hooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.hooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.hooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
