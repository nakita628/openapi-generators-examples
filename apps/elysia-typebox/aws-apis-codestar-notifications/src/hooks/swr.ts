import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCreateNotificationRuleKey() {
  return ['createNotificationRule'] as const
}

export function getDeleteNotificationRuleKey() {
  return ['deleteNotificationRule'] as const
}

export function getDeleteTargetKey() {
  return ['deleteTarget'] as const
}

export function getDescribeNotificationRuleKey() {
  return ['describeNotificationRule'] as const
}

export function getListEventTypesKey() {
  return ['listEventTypes'] as const
}

export function getListNotificationRulesKey() {
  return ['listNotificationRules'] as const
}

export function getListTagsForResourceKey() {
  return ['listTagsForResource'] as const
}

export function getListTargetsKey() {
  return ['listTargets'] as const
}

export function getSubscribeKey() {
  return ['subscribe'] as const
}

export function getTagResourceKey() {
  return ['tagResource'] as const
}

export function getUnsubscribeKey() {
  return ['unsubscribe'] as const
}

export function getUpdateNotificationRuleKey() {
  return ['updateNotificationRule'] as const
}

export function getPostCreateNotificationRuleKey() {
  return ['createNotificationRule', '/createNotificationRule', 'POST'] as const
}

export function usePostCreateNotificationRule<
  TError = Exclude<Awaited<ReturnType<typeof client.createNotificationRule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createNotificationRule.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createNotificationRule.post>[0]
      options?: Parameters<typeof client.createNotificationRule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateNotificationRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createNotificationRule.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createNotificationRule.post>[0]
        options?: Parameters<typeof client.createNotificationRule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createNotificationRule.post>[0]
            options?: Parameters<typeof client.createNotificationRule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createNotificationRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteNotificationRuleKey() {
  return ['deleteNotificationRule', '/deleteNotificationRule', 'POST'] as const
}

export function usePostDeleteNotificationRule<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteNotificationRule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.deleteNotificationRule.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteNotificationRule.post>[0]
      options?: Parameters<typeof client.deleteNotificationRule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteNotificationRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteNotificationRule.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteNotificationRule.post>[0]
        options?: Parameters<typeof client.deleteNotificationRule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteNotificationRule.post>[0]
            options?: Parameters<typeof client.deleteNotificationRule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteNotificationRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteTargetKey() {
  return ['deleteTarget', '/deleteTarget', 'POST'] as const
}

export function usePostDeleteTarget<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteTarget.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteTarget.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteTarget.post>[0]
      options?: Parameters<typeof client.deleteTarget.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteTarget.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteTarget.post>[0]
        options?: Parameters<typeof client.deleteTarget.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteTarget.post>[0]
            options?: Parameters<typeof client.deleteTarget.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteTarget.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeNotificationRuleKey() {
  return ['describeNotificationRule', '/describeNotificationRule', 'POST'] as const
}

export function usePostDescribeNotificationRule<
  TError = Exclude<Awaited<ReturnType<typeof client.describeNotificationRule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeNotificationRule.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeNotificationRule.post>[0]
      options?: Parameters<typeof client.describeNotificationRule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeNotificationRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeNotificationRule.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeNotificationRule.post>[0]
        options?: Parameters<typeof client.describeNotificationRule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeNotificationRule.post>[0]
            options?: Parameters<typeof client.describeNotificationRule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeNotificationRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListEventTypesKey() {
  return ['listEventTypes', '/listEventTypes', 'POST'] as const
}

export function usePostListEventTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.listEventTypes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listEventTypes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listEventTypes.post>[0]
      options?: Parameters<typeof client.listEventTypes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListEventTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listEventTypes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listEventTypes.post>[0]
        options?: Parameters<typeof client.listEventTypes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listEventTypes.post>[0]
            options?: Parameters<typeof client.listEventTypes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listEventTypes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListNotificationRulesKey() {
  return ['listNotificationRules', '/listNotificationRules', 'POST'] as const
}

export function usePostListNotificationRules<
  TError = Exclude<Awaited<ReturnType<typeof client.listNotificationRules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listNotificationRules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listNotificationRules.post>[0]
      options?: Parameters<typeof client.listNotificationRules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListNotificationRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listNotificationRules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listNotificationRules.post>[0]
        options?: Parameters<typeof client.listNotificationRules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listNotificationRules.post>[0]
            options?: Parameters<typeof client.listNotificationRules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listNotificationRules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTagsForResourceKey() {
  return ['listTagsForResource', '/listTagsForResource', 'POST'] as const
}

export function usePostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.listTagsForResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listTagsForResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listTagsForResource.post>[0]
      options?: Parameters<typeof client.listTagsForResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listTagsForResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listTagsForResource.post>[0]
        options?: Parameters<typeof client.listTagsForResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listTagsForResource.post>[0]
            options?: Parameters<typeof client.listTagsForResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listTagsForResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTargetsKey() {
  return ['listTargets', '/listTargets', 'POST'] as const
}

export function usePostListTargets<
  TError = Exclude<Awaited<ReturnType<typeof client.listTargets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listTargets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listTargets.post>[0]
      options?: Parameters<typeof client.listTargets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listTargets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listTargets.post>[0]
        options?: Parameters<typeof client.listTargets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listTargets.post>[0]
            options?: Parameters<typeof client.listTargets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listTargets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubscribeKey() {
  return ['subscribe', '/subscribe', 'POST'] as const
}

export function usePostSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscribe.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subscribe.post>[0]
      options?: Parameters<typeof client.subscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subscribe.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subscribe.post>[0]
        options?: Parameters<typeof client.subscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subscribe.post>[0]
            options?: Parameters<typeof client.subscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagResourceKey() {
  return ['tagResource', '/tagResource', 'POST'] as const
}

export function usePostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.tagResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tagResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tagResource.post>[0]
      options?: Parameters<typeof client.tagResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tagResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tagResource.post>[0]
        options?: Parameters<typeof client.tagResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tagResource.post>[0]
            options?: Parameters<typeof client.tagResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnsubscribeKey() {
  return ['unsubscribe', '/unsubscribe', 'POST'] as const
}

export function usePostUnsubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.unsubscribe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.unsubscribe.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unsubscribe.post>[0]
      options?: Parameters<typeof client.unsubscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnsubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.unsubscribe.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unsubscribe.post>[0]
        options?: Parameters<typeof client.unsubscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unsubscribe.post>[0]
            options?: Parameters<typeof client.unsubscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.unsubscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateNotificationRuleKey() {
  return ['updateNotificationRule', '/updateNotificationRule', 'POST'] as const
}

export function usePostUpdateNotificationRule<
  TError = Exclude<Awaited<ReturnType<typeof client.updateNotificationRule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateNotificationRule.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateNotificationRule.post>[0]
      options?: Parameters<typeof client.updateNotificationRule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateNotificationRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateNotificationRule.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateNotificationRule.post>[0]
        options?: Parameters<typeof client.updateNotificationRule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateNotificationRule.post>[0]
            options?: Parameters<typeof client.updateNotificationRule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateNotificationRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
