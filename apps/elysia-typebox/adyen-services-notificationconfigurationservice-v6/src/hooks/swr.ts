import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostCreateNotificationConfigurationKey() {
  return ['createNotificationConfiguration', '/createNotificationConfiguration', 'POST'] as const
}

export function usePostCreateNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createNotificationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.createNotificationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createNotificationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createNotificationConfiguration.post>[0]
        options?: Parameters<typeof client.createNotificationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.createNotificationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createNotificationConfiguration.post(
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

export function getPostDeleteNotificationConfigurationsKey() {
  return ['deleteNotificationConfigurations', '/deleteNotificationConfigurations', 'POST'] as const
}

export function usePostDeleteNotificationConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deleteNotificationConfigurations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.deleteNotificationConfigurations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteNotificationConfigurations.post>[0]
      options?: Parameters<typeof client.deleteNotificationConfigurations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteNotificationConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteNotificationConfigurations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteNotificationConfigurations.post>[0]
        options?: Parameters<typeof client.deleteNotificationConfigurations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteNotificationConfigurations.post>[0]
            options?: Parameters<typeof client.deleteNotificationConfigurations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteNotificationConfigurations.post(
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

export function getPostGetNotificationConfigurationKey() {
  return ['getNotificationConfiguration', '/getNotificationConfiguration', 'POST'] as const
}

export function usePostGetNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getNotificationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.getNotificationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getNotificationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getNotificationConfiguration.post>[0]
        options?: Parameters<typeof client.getNotificationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.getNotificationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getNotificationConfiguration.post(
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

export function getPostGetNotificationConfigurationListKey() {
  return ['getNotificationConfigurationList', '/getNotificationConfigurationList', 'POST'] as const
}

export function usePostGetNotificationConfigurationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getNotificationConfigurationList.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getNotificationConfigurationList.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getNotificationConfigurationList.post>[0]
      options?: Parameters<typeof client.getNotificationConfigurationList.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetNotificationConfigurationListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getNotificationConfigurationList.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getNotificationConfigurationList.post>[0]
        options?: Parameters<typeof client.getNotificationConfigurationList.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getNotificationConfigurationList.post>[0]
            options?: Parameters<typeof client.getNotificationConfigurationList.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getNotificationConfigurationList.post(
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

export function getPostTestNotificationConfigurationKey() {
  return ['testNotificationConfiguration', '/testNotificationConfiguration', 'POST'] as const
}

export function usePostTestNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.testNotificationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.testNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.testNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.testNotificationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.testNotificationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.testNotificationConfiguration.post>[0]
        options?: Parameters<typeof client.testNotificationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.testNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.testNotificationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.testNotificationConfiguration.post(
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

export function getPostUpdateNotificationConfigurationKey() {
  return ['updateNotificationConfiguration', '/updateNotificationConfiguration', 'POST'] as const
}

export function usePostUpdateNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
        options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateNotificationConfiguration.post(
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
