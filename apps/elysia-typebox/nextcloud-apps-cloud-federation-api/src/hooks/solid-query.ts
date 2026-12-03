import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostIndexPhpOcmShares<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm']['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndexPhpOcmSharesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostIndexPhpOcmNotifications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm']['notifications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndexPhpOcmNotificationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
