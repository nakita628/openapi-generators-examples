import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getPostIndexPhpOcmSharesKey() {
  return ['index.php', '/index.php/ocm/shares', 'POST'] as const
}

export function usePostIndexPhpOcmShares<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm']['shares']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['ocm']['shares']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpOcmSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['ocm']['shares']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[0]
        options?: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].ocm.shares.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndexPhpOcmNotificationsKey() {
  return ['index.php', '/index.php/ocm/notifications', 'POST'] as const
}

export function usePostIndexPhpOcmNotifications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm']['notifications']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['ocm']['notifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpOcmNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['ocm']['notifications']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[0]
        options?: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].ocm.notifications.post(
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
