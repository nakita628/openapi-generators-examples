import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostCreateNotificationRuleMutationKey() {
  return ['createNotificationRule', '/createNotificationRule', 'POST'] as const
}

export function getPostCreateNotificationRuleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createNotificationRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createNotificationRule.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.createNotificationRule.post>[0]
      options?: Parameters<typeof client.createNotificationRule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateNotificationRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createNotificationRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateNotificationRule<
  TError = Exclude<Awaited<ReturnType<typeof client.createNotificationRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createNotificationRule.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createNotificationRule.post>[0]
            options?: Parameters<typeof client.createNotificationRule.post>[1]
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
    const mutationDefaults = getPostCreateNotificationRuleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteNotificationRuleMutationKey() {
  return ['deleteNotificationRule', '/deleteNotificationRule', 'POST'] as const
}

export function getPostDeleteNotificationRuleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteNotificationRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deleteNotificationRule.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.deleteNotificationRule.post>[0]
      options?: Parameters<typeof client.deleteNotificationRule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteNotificationRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteNotificationRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteNotificationRule<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteNotificationRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteNotificationRule.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteNotificationRule.post>[0]
            options?: Parameters<typeof client.deleteNotificationRule.post>[1]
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
    const mutationDefaults = getPostDeleteNotificationRuleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteTargetMutationKey() {
  return ['deleteTarget', '/deleteTarget', 'POST'] as const
}

export function getPostDeleteTargetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteTarget.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteTarget.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteTarget.post>[0]
      options?: Parameters<typeof client.deleteTarget.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteTarget.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteTarget<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteTarget.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteTarget.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deleteTarget.post>[0]
            options?: Parameters<typeof client.deleteTarget.post>[1]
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
    const mutationDefaults = getPostDeleteTargetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeNotificationRuleMutationKey() {
  return ['describeNotificationRule', '/describeNotificationRule', 'POST'] as const
}

export function getPostDescribeNotificationRuleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeNotificationRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeNotificationRule.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeNotificationRule.post>[0]
      options?: Parameters<typeof client.describeNotificationRule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeNotificationRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeNotificationRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeNotificationRule<
  TError = Exclude<Awaited<ReturnType<typeof client.describeNotificationRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeNotificationRule.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeNotificationRule.post>[0]
            options?: Parameters<typeof client.describeNotificationRule.post>[1]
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
    const mutationDefaults = getPostDescribeNotificationRuleMutationOptions<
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

export function getPostListEventTypesMutationKey() {
  return ['listEventTypes', '/listEventTypes', 'POST'] as const
}

export function getPostListEventTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listEventTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listEventTypes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listEventTypes.post>[0]
      options?: Parameters<typeof client.listEventTypes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListEventTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listEventTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListEventTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.listEventTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listEventTypes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listEventTypes.post>[0]
            options?: Parameters<typeof client.listEventTypes.post>[1]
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
    const mutationDefaults = getPostListEventTypesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListNotificationRulesMutationKey() {
  return ['listNotificationRules', '/listNotificationRules', 'POST'] as const
}

export function getPostListNotificationRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listNotificationRules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listNotificationRules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listNotificationRules.post>[0]
      options?: Parameters<typeof client.listNotificationRules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListNotificationRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listNotificationRules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListNotificationRules<
  TError = Exclude<Awaited<ReturnType<typeof client.listNotificationRules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listNotificationRules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listNotificationRules.post>[0]
            options?: Parameters<typeof client.listNotificationRules.post>[1]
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
    const mutationDefaults = getPostListNotificationRulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListTagsForResourceMutationKey() {
  return ['listTagsForResource', '/listTagsForResource', 'POST'] as const
}

export function getPostListTagsForResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listTagsForResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listTagsForResource.post>[0]
      options?: Parameters<typeof client.listTagsForResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listTagsForResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.listTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listTagsForResource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listTagsForResource.post>[0]
            options?: Parameters<typeof client.listTagsForResource.post>[1]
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
    const mutationDefaults = getPostListTagsForResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListTargetsMutationKey() {
  return ['listTargets', '/listTargets', 'POST'] as const
}

export function getPostListTargetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listTargets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listTargets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listTargets.post>[0]
      options?: Parameters<typeof client.listTargets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listTargets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListTargets<
  TError = Exclude<Awaited<ReturnType<typeof client.listTargets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listTargets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listTargets.post>[0]
            options?: Parameters<typeof client.listTargets.post>[1]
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
    const mutationDefaults = getPostListTargetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubscribeMutationKey() {
  return ['subscribe', '/subscribe', 'POST'] as const
}

export function getPostSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscribe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscribe.post>[0]
      options?: Parameters<typeof client.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscribe.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subscribe.post>[0]
            options?: Parameters<typeof client.subscribe.post>[1]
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
    const mutationDefaults = getPostSubscribeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagResourceMutationKey() {
  return ['tagResource', '/tagResource', 'POST'] as const
}

export function getPostTagResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tagResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tagResource.post>[0]
      options?: Parameters<typeof client.tagResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.tagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tagResource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tagResource.post>[0]
            options?: Parameters<typeof client.tagResource.post>[1]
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
    const mutationDefaults = getPostTagResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUnsubscribeMutationKey() {
  return ['unsubscribe', '/unsubscribe', 'POST'] as const
}

export function getPostUnsubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.unsubscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.unsubscribe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.unsubscribe.post>[0]
      options?: Parameters<typeof client.unsubscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unsubscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnsubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.unsubscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.unsubscribe.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.unsubscribe.post>[0]
            options?: Parameters<typeof client.unsubscribe.post>[1]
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
    const mutationDefaults = getPostUnsubscribeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateNotificationRuleMutationKey() {
  return ['updateNotificationRule', '/updateNotificationRule', 'POST'] as const
}

export function getPostUpdateNotificationRuleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateNotificationRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateNotificationRule.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateNotificationRule.post>[0]
      options?: Parameters<typeof client.updateNotificationRule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateNotificationRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateNotificationRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateNotificationRule<
  TError = Exclude<Awaited<ReturnType<typeof client.updateNotificationRule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateNotificationRule.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateNotificationRule.post>[0]
            options?: Parameters<typeof client.updateNotificationRule.post>[1]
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
    const mutationDefaults = getPostUpdateNotificationRuleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
