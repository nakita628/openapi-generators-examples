import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getPostIndexPhpOcmSharesMutationKey() {
  return ['index.php', '/index.php/ocm/shares', 'POST'] as const
}

export function getPostIndexPhpOcmSharesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm']['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['ocm']['shares']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpOcmSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].ocm.shares.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexPhpOcmShares<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm']['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['ocm']['shares']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['ocm']['shares']['post']>[1]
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
  const mutationDefaults = getPostIndexPhpOcmSharesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIndexPhpOcmNotificationsMutationKey() {
  return ['index.php', '/index.php/ocm/notifications', 'POST'] as const
}

export function getPostIndexPhpOcmNotificationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm']['notifications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['ocm']['notifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpOcmNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].ocm.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexPhpOcmNotifications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm']['notifications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['ocm']['notifications']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['ocm']['notifications']['post']>[1]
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
  const mutationDefaults = getPostIndexPhpOcmNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
