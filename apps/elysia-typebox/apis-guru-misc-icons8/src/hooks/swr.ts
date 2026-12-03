import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiTaskWebFontCollectionKey() {
  return ['api', '/api/task/web-font/collection', 'POST'] as const
}

export function usePostApiTaskWebFontCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.task)['web-font']['collection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.task)['web-font']['collection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[0]
      options?: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTaskWebFontCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.task)['web-font']['collection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[0]
        options?: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[0]
            options?: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.task['web-font'].collection.post(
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

export function getPostApiTaskWebFontIconsKey() {
  return ['api', '/api/task/web-font/icons', 'POST'] as const
}

export function usePostApiTaskWebFontIcons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.task)['web-font']['icons']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.task)['web-font']['icons']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[0]
      options?: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTaskWebFontIconsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.task)['web-font']['icons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[0]
        options?: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[0]
            options?: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.task['web-font'].icons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
