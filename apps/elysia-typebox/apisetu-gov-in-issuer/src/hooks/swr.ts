import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getYourPullDOCRequestAPIPathKey() {
  return ['Your Pull DOC Request API Path'] as const
}

export function getYourPullURIRequestAPIPathKey() {
  return ['Your Pull URI Request API Path'] as const
}

export function getPostYourPullDOCRequestAPIPathKey() {
  return ['Your Pull DOC Request API Path', '/Your Pull DOC Request API Path', 'POST'] as const
}

export function usePostYourPullDOCRequestAPIPath<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[0]
      options?: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYourPullDOCRequestAPIPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[0]
        options?: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[0]
            options?: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['Your Pull DOC Request API Path'].post(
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

export function getPostYourPullURIRequestAPIPathKey() {
  return ['Your Pull URI Request API Path', '/Your Pull URI Request API Path', 'POST'] as const
}

export function usePostYourPullURIRequestAPIPath<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[0]
      options?: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYourPullURIRequestAPIPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[0]
        options?: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[0]
            options?: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['Your Pull URI Request API Path'].post(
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
