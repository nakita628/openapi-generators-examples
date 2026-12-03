import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1DevicesQueryMutationKey() {
  return ['v1', '/v1/devices:query', 'POST'] as const
}

export function getPostV1DevicesQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['devices:query']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['devices:query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['devices:query']['post']>[0]
      options?: Parameters<(typeof client.v1)['devices:query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DevicesQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['devices:query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DevicesQuery<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['devices:query']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['devices:query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['devices:query']['post']>[0]
            options?: Parameters<(typeof client.v1)['devices:query']['post']>[1]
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
    const mutationDefaults = getPostV1DevicesQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DevicesReportStateAndNotificationMutationKey() {
  return ['v1', '/v1/devices:reportStateAndNotification', 'POST'] as const
}

export function getPostV1DevicesReportStateAndNotificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['devices:reportStateAndNotification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['devices:reportStateAndNotification']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['devices:reportStateAndNotification']['post']>[0]
      options?: Parameters<(typeof client.v1)['devices:reportStateAndNotification']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DevicesReportStateAndNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['devices:reportStateAndNotification'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DevicesReportStateAndNotification<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['devices:reportStateAndNotification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['devices:reportStateAndNotification']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['devices:reportStateAndNotification']['post']>[0]
            options?: Parameters<
              (typeof client.v1)['devices:reportStateAndNotification']['post']
            >[1]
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
    const mutationDefaults = getPostV1DevicesReportStateAndNotificationMutationOptions<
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

export function getPostV1DevicesRequestSyncMutationKey() {
  return ['v1', '/v1/devices:requestSync', 'POST'] as const
}

export function getPostV1DevicesRequestSyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['devices:requestSync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['devices:requestSync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['devices:requestSync']['post']>[0]
      options?: Parameters<(typeof client.v1)['devices:requestSync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DevicesRequestSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['devices:requestSync'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DevicesRequestSync<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['devices:requestSync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['devices:requestSync']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['devices:requestSync']['post']>[0]
            options?: Parameters<(typeof client.v1)['devices:requestSync']['post']>[1]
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
    const mutationDefaults = getPostV1DevicesRequestSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DevicesSyncMutationKey() {
  return ['v1', '/v1/devices:sync', 'POST'] as const
}

export function getPostV1DevicesSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['devices:sync']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['devices:sync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['devices:sync']['post']>[0]
      options?: Parameters<(typeof client.v1)['devices:sync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DevicesSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['devices:sync'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DevicesSync<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['devices:sync']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['devices:sync']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['devices:sync']['post']>[0]
            options?: Parameters<(typeof client.v1)['devices:sync']['post']>[1]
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
    const mutationDefaults = getPostV1DevicesSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1AgentUserIdMutationKey() {
  return ['v1', '/v1/{agentUserId}', 'DELETE'] as const
}

export function getDeleteV1AgentUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AgentUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1AgentUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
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
    const mutationDefaults = getDeleteV1AgentUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
