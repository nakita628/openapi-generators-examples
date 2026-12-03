import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCreateNotificationConfigurationKey() {
  return ['createNotificationConfiguration'] as const
}

export function getDeleteNotificationConfigurationsKey() {
  return ['deleteNotificationConfigurations'] as const
}

export function getGetNotificationConfigurationKey() {
  return ['getNotificationConfiguration'] as const
}

export function getGetNotificationConfigurationListKey() {
  return ['getNotificationConfigurationList'] as const
}

export function getTestNotificationConfigurationKey() {
  return ['testNotificationConfiguration'] as const
}

export function getUpdateNotificationConfigurationKey() {
  return ['updateNotificationConfiguration'] as const
}

export function getPostCreateNotificationConfigurationMutationKey() {
  return ['createNotificationConfiguration', '/createNotificationConfiguration', 'POST'] as const
}

export function getPostCreateNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.createNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.createNotificationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createNotificationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createNotificationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.createNotificationConfiguration.post>[1]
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
    const mutationDefaults = getPostCreateNotificationConfigurationMutationOptions<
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

export function getPostDeleteNotificationConfigurationsMutationKey() {
  return ['deleteNotificationConfigurations', '/deleteNotificationConfigurations', 'POST'] as const
}

export function getPostDeleteNotificationConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deleteNotificationConfigurations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deleteNotificationConfigurations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.deleteNotificationConfigurations.post>[0]
      options?: Parameters<typeof client.deleteNotificationConfigurations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteNotificationConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteNotificationConfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteNotificationConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deleteNotificationConfigurations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteNotificationConfigurations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteNotificationConfigurations.post>[0]
            options?: Parameters<typeof client.deleteNotificationConfigurations.post>[1]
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
    const mutationDefaults = getPostDeleteNotificationConfigurationsMutationOptions<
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

export function getPostGetNotificationConfigurationMutationKey() {
  return ['getNotificationConfiguration', '/getNotificationConfiguration', 'POST'] as const
}

export function getPostGetNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.getNotificationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getNotificationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getNotificationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.getNotificationConfiguration.post>[1]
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
    const mutationDefaults = getPostGetNotificationConfigurationMutationOptions<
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

export function getPostGetNotificationConfigurationListMutationKey() {
  return ['getNotificationConfigurationList', '/getNotificationConfigurationList', 'POST'] as const
}

export function getPostGetNotificationConfigurationListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getNotificationConfigurationList.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getNotificationConfigurationList.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getNotificationConfigurationList.post>[0]
      options?: Parameters<typeof client.getNotificationConfigurationList.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetNotificationConfigurationListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getNotificationConfigurationList.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetNotificationConfigurationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getNotificationConfigurationList.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getNotificationConfigurationList.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getNotificationConfigurationList.post>[0]
            options?: Parameters<typeof client.getNotificationConfigurationList.post>[1]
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
    const mutationDefaults = getPostGetNotificationConfigurationListMutationOptions<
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

export function getPostTestNotificationConfigurationMutationKey() {
  return ['testNotificationConfiguration', '/testNotificationConfiguration', 'POST'] as const
}

export function getPostTestNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.testNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.testNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.testNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.testNotificationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.testNotificationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTestNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.testNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.testNotificationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.testNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.testNotificationConfiguration.post>[1]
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
    const mutationDefaults = getPostTestNotificationConfigurationMutationOptions<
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

export function getPostUpdateNotificationConfigurationMutationKey() {
  return ['updateNotificationConfiguration', '/updateNotificationConfiguration', 'POST'] as const
}

export function getPostUpdateNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateNotificationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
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
    const mutationDefaults = getPostUpdateNotificationConfigurationMutationOptions<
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
