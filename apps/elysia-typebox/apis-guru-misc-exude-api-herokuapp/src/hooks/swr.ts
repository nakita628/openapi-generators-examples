import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getExudeKey() {
  return ['exude'] as const
}

export function getPostExudeTypeDataKey() {
  return ['exude', '/exude/{type}/data', 'POST'] as const
}

export function usePostExudeTypeData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exude>['data']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.exude>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exude>['data']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.exude>['data']['post']>[0]
        options?: Parameters<ReturnType<typeof client.exude>['data']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExudeTypeDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exude>['data']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.exude>['data']['post']>[0]
        options?: Parameters<ReturnType<typeof client.exude>['data']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.exude>['data']['post']>[0]
            options?: Parameters<ReturnType<typeof client.exude>['data']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.exude(params).data.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExudeTypeFileKey() {
  return ['exude', '/exude/{type}/file', 'POST'] as const
}

export function usePostExudeTypeFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exude>['file']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.exude>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exude>['file']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.exude>['file']['post']>[0]
        options?: Parameters<ReturnType<typeof client.exude>['file']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExudeTypeFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exude>['file']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.exude>['file']['post']>[0]
        options?: Parameters<ReturnType<typeof client.exude>['file']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.exude>['file']['post']>[0]
            options?: Parameters<ReturnType<typeof client.exude>['file']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.exude(params).file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
