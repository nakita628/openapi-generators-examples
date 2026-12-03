import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getEventNotificationsKey() {
  return ['event-notifications'] as const
}

export function getPostEventNotificationsMutationKey() {
  return ['event-notifications', '/event-notifications', 'POST'] as const
}

export function getPostEventNotificationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-notifications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['event-notifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['event-notifications']['post']>[0]
      options: Parameters<(typeof client)['event-notifications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['event-notifications'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventNotifications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-notifications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['event-notifications']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['event-notifications']['post']>[0]
            options: Parameters<(typeof client)['event-notifications']['post']>[1]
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
    const mutationDefaults = getPostEventNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
