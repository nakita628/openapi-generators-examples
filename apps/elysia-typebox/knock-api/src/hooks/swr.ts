import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1ObjectsCollectionIdKey(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
) {
  return ['v1', '/v1/objects/{collection}/{id}', params, params2] as const
}

export function useGetV1ObjectsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.objects(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObjectsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.objects(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ObjectsCollectionIdKey() {
  return ['v1', '/v1/objects/{collection}/{id}', 'PUT'] as const
}

export function usePutV1ObjectsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObjectsCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.objects(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ObjectsCollectionIdKey() {
  return ['v1', '/v1/objects/{collection}/{id}', 'DELETE'] as const
}

export function useDeleteV1ObjectsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ObjectsCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdGuidesMessagesInteractedKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/interacted', 'PUT'] as const
}

export function usePutV1UsersUserIdGuidesMessagesInteracted<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdGuidesMessagesInteractedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .guides.messages.interacted.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1IntegrationsCensusCustomDestinationKey() {
  return ['v1', '/v1/integrations/census/custom-destination', 'POST'] as const
}

export function usePostV1IntegrationsCensusCustomDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.integrations.census)['custom-destination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.integrations.census)['custom-destination']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.integrations.census)['custom-destination']['post']>[0]
      options?: Parameters<(typeof client.v1.integrations.census)['custom-destination']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1IntegrationsCensusCustomDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.integrations.census)['custom-destination']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.integrations.census)['custom-destination']['post']>[0]
        options?: Parameters<
          (typeof client.v1.integrations.census)['custom-destination']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.integrations.census)['custom-destination']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.integrations.census)['custom-destination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.integrations.census['custom-destination'].post(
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

export function getGetV1UsersUserIdSubscriptionsKey(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{user_id}/subscriptions', params, keyArgs] as const
}

export function useGetV1UsersUserIdSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['subscriptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['subscriptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkflowsKeyCancelKey() {
  return ['v1', '/v1/workflows/{key}/cancel', 'POST'] as const
}

export function usePostV1WorkflowsKeyCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsKeyCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdGuidesMessagesArchivedKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/archived', 'PUT'] as const
}

export function usePutV1UsersUserIdGuidesMessagesArchived<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdGuidesMessagesArchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .guides.messages.archived.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UsersUserIdGuidesMessagesArchivedKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/archived', 'DELETE'] as const
}

export function useDeleteV1UsersUserIdGuidesMessagesArchived<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersUserIdGuidesMessagesArchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .guides.messages.archived.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdPreferencesIdChannelTypesKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/channel_types', 'PUT'] as const
}

export function usePutV1UsersUserIdPreferencesIdChannelTypes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdPreferencesIdChannelTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .channel_types.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/preferences/{id}/categories', 'PUT'] as const
}

export function usePutV1ObjectsCollectionObjectIdPreferencesIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
        >['categories']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['categories']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['categories']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['categories']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['categories']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['categories']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['categories']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['categories']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['categories']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .categories.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MessagesKey(options?: Parameters<typeof client.v1.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages', keyArgs] as const
}

export function useGetV1Messages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Messages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1UsersUserIdPreferencesIdChannelTypesTypeKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/channel_types/{type}', 'PUT'] as const
}

export function usePutV1UsersUserIdPreferencesIdChannelTypesType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdPreferencesIdChannelTypesTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .channel_types(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProvidersMsTeamsChannelIdChannelsKey(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/ms-teams/{channel_id}/channels', params, keyArgs] as const
}

export function useGetV1ProvidersMsTeamsChannelIdChannels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersMsTeamsChannelIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.providers['ms-teams'](params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProvidersMsTeamsChannelIdChannels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersMsTeamsChannelIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.providers['ms-teams'](params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1MessagesMessageIdInteractedKey() {
  return ['v1', '/v1/messages/{message_id}/interacted', 'PUT'] as const
}

export function usePutV1MessagesMessageIdInteracted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['interacted']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['interacted']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MessagesMessageIdInteractedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['interacted']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .messages(params)
          .interacted.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MessagesMessageIdEventsKey(
  params: Parameters<typeof client.v1.messages>[0],
  options?: Parameters<ReturnType<typeof client.v1.messages>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages/{message_id}/events', params, keyArgs] as const
}

export function useGetV1MessagesMessageIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MessagesMessageIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersUserIdMessagesKey(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{user_id}/messages', params, keyArgs] as const
}

export function useGetV1UsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ProvidersSlackChannelIdRevokeAccessKey() {
  return ['v1', '/v1/providers/slack/{channel_id}/revoke_access', 'PUT'] as const
}

export function usePutV1ProvidersSlackChannelIdRevokeAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.providers.slack>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>[0]
        options: Parameters<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ProvidersSlackChannelIdRevokeAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>[0]
        options: Parameters<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.providers
          .slack(params)
          .revoke_access.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObjectsCollectionBulkDeleteKey() {
  return ['v1', '/v1/objects/{collection}/bulk/delete', 'POST'] as const
}

export function usePostV1ObjectsCollectionBulkDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObjectsCollectionBulkDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)
          .bulk.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdPreferencesIdWorkflowsKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/workflows', 'PUT'] as const
}

export function usePutV1UsersUserIdPreferencesIdWorkflows<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdPreferencesIdWorkflowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .workflows.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersUserIdGuidesChannelIdKey(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['guides']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{user_id}/guides/{channel_id}', params, params2, keyArgs] as const
}

export function useGetV1UsersUserIdGuidesChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['guides']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdGuidesChannelIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).guides(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdGuidesChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['guides']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdGuidesChannelIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).guides(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersUserIdSchedulesKey(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{user_id}/schedules', params, keyArgs] as const
}

export function useGetV1UsersUserIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyKey() {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}/categories/{key}',
    'PUT',
  ] as const
}

export function usePutV1ObjectsCollectionObjectIdPreferencesIdCategoriesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['categories']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['categories']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['categories']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['categories']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['categories']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['categories']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['categories']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['categories']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
                >['categories']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
                >['categories']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .categories(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdPreferencesIdCategoriesKeyKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/categories/{key}', 'PUT'] as const
}

export function usePutV1UsersUserIdPreferencesIdCategoriesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdPreferencesIdCategoriesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .categories(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MessagesMessageIdContentKey(
  params: Parameters<typeof client.v1.messages>[0],
) {
  return ['v1', '/v1/messages/{message_id}/content', params] as const
}

export function useGetV1MessagesMessageIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdContentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MessagesMessageIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdContentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProvidersMsTeamsChannelIdAuthCheckKey(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/ms-teams/{channel_id}/auth_check', params, keyArgs] as const
}

export function useGetV1ProvidersMsTeamsChannelIdAuthCheck<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersMsTeamsChannelIdAuthCheckKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.providers['ms-teams'](params).auth_check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProvidersMsTeamsChannelIdAuthCheck<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersMsTeamsChannelIdAuthCheckKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.providers['ms-teams'](params).auth_check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ProvidersMsTeamsChannelIdRevokeAccessKey() {
  return ['v1', '/v1/providers/ms-teams/{channel_id}/revoke_access', 'PUT'] as const
}

export function usePutV1ProvidersMsTeamsChannelIdRevokeAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ProvidersMsTeamsChannelIdRevokeAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.providers['ms-teams'](params).revoke_access.put(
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

export function getGetV1UsersUserIdFeedsIdSettingsKey(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['feeds']>[0],
) {
  return ['v1', '/v1/users/{user_id}/feeds/{id}/settings', params, params2] as const
}

export function useGetV1UsersUserIdFeedsIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['feeds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdFeedsIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .feeds(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdFeedsIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['feeds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdFeedsIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .feeds(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1UsersUserIdGuidesEngagementsResetKey() {
  return ['v1', '/v1/users/{user_id}/guides/engagements/reset', 'PUT'] as const
}

export function usePutV1UsersUserIdGuidesEngagementsReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdGuidesEngagementsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .guides.engagements.reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObjectsCollectionObjectIdPreferencesKey(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
) {
  return ['v1', '/v1/objects/{collection}/{object_id}/preferences', params, params2] as const
}

export function useGetV1ObjectsCollectionObjectIdPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionObjectIdPreferencesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObjectsCollectionObjectIdPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionObjectIdPreferencesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1MessagesMessageIdActivitiesKey(
  params: Parameters<typeof client.v1.messages>[0],
  options?: Parameters<ReturnType<typeof client.v1.messages>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages/{message_id}/activities', params, keyArgs] as const
}

export function useGetV1MessagesMessageIdActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MessagesMessageIdActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TenantsKey(options?: Parameters<typeof client.v1.tenants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tenants', keyArgs] as const
}

export function useGetV1Tenants<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tenants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tenants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tenants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TenantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.tenants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tenants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Tenants<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tenants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tenants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tenants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TenantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.tenants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tenants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/preferences/{id}/workflows', 'PUT'] as const
}

export function usePutV1ObjectsCollectionObjectIdPreferencesIdWorkflows<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
        >['workflows']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['workflows']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['workflows']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['workflows']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['workflows']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['workflows']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['workflows']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['workflows']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['workflows']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .workflows.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObjectsCollectionIdMessagesKey(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/objects/{collection}/{id}/messages', params, params2, keyArgs] as const
}

export function useGetV1ObjectsCollectionIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionIdMessagesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.objects(params)(params2).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObjectsCollectionIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionIdMessagesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.objects(params)(params2).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1NotifyKey() {
  return ['v1', '/v1/notify', 'POST'] as const
}

export function usePostV1Notify<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.notify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.notify.post>[0]
      options?: Parameters<typeof client.v1.notify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.notify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.notify.post>[0]
        options?: Parameters<typeof client.v1.notify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.notify.post>[0]
            options?: Parameters<typeof client.v1.notify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1MessagesBatchArchivedKey() {
  return ['v1', '/v1/messages/batch/archived', 'POST'] as const
}

export function usePostV1MessagesBatchArchived<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.messages.batch.archived.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.archived.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.messages.batch.archived.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.archived.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MessagesBatchArchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.messages.batch.archived.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.messages.batch.archived.post>[0]
        options?: Parameters<typeof client.v1.messages.batch.archived.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.messages.batch.archived.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.archived.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages.batch.archived.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersUserIdFeedsIdKey(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['feeds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{user_id}/feeds/{id}', params, params2, keyArgs] as const
}

export function useGetV1UsersUserIdFeedsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['feeds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdFeedsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).feeds(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdFeedsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['feeds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdFeedsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).feeds(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MessagesBatchUnarchivedKey() {
  return ['v1', '/v1/messages/batch/unarchived', 'POST'] as const
}

export function usePostV1MessagesBatchUnarchived<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.messages.batch.unarchived.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.unarchived.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.messages.batch.unarchived.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.unarchived.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MessagesBatchUnarchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.messages.batch.unarchived.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.messages.batch.unarchived.post>[0]
        options?: Parameters<typeof client.v1.messages.batch.unarchived.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.messages.batch.unarchived.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.unarchived.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages.batch.unarchived.post(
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

export function getGetV1ProvidersMsTeamsChannelIdTeamsKey(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/ms-teams/{channel_id}/teams', params, keyArgs] as const
}

export function useGetV1ProvidersMsTeamsChannelIdTeams<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersMsTeamsChannelIdTeamsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.providers['ms-teams'](params).teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProvidersMsTeamsChannelIdTeams<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.providers)['ms-teams']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersMsTeamsChannelIdTeamsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.providers['ms-teams'](params).teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UsersUserIdMergeKey() {
  return ['v1', '/v1/users/{user_id}/merge', 'POST'] as const
}

export function usePostV1UsersUserIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['merge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['merge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersUserIdMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['merge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users(params).merge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObjectsCollectionBulkSubscriptionsDeleteKey() {
  return ['v1', '/v1/objects/{collection}/bulk/subscriptions/delete', 'POST'] as const
}

export function usePostV1ObjectsCollectionBulkSubscriptionsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObjectsCollectionBulkSubscriptionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)
          .bulk.subscriptions.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdPreferencesIdCategoriesKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/categories', 'PUT'] as const
}

export function usePutV1UsersUserIdPreferencesIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdPreferencesIdCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .categories.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObjectsCollectionKey(
  params: Parameters<typeof client.v1.objects>[0],
  options?: Parameters<ReturnType<typeof client.v1.objects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/objects/{collection}', params, keyArgs] as const
}

export function useGetV1ObjectsCollection<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.objects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.objects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.objects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObjectsCollection<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.objects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.objects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.objects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersKey(options?: Parameters<typeof client.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users', keyArgs] as const
}

export function useGetV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowRecipientRunsIdKey(
  params: Parameters<typeof client.v1.workflow_recipient_runs>[0],
) {
  return ['v1', '/v1/workflow_recipient_runs/{id}', params] as const
}

export function useGetV1WorkflowRecipientRunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflow_recipient_runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowRecipientRunsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflow_recipient_runs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowRecipientRunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflow_recipient_runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowRecipientRunsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflow_recipient_runs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1MessagesMessageIdSeenKey() {
  return ['v1', '/v1/messages/{message_id}/seen', 'PUT'] as const
}

export function usePutV1MessagesMessageIdSeen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MessagesMessageIdSeenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages(params).seen.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MessagesMessageIdSeenKey() {
  return ['v1', '/v1/messages/{message_id}/seen', 'DELETE'] as const
}

export function useDeleteV1MessagesMessageIdSeen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MessagesMessageIdSeenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages(params).seen.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProvidersSlackChannelIdAuthCheckKey(
  params: Parameters<typeof client.v1.providers.slack>[0],
  options: Parameters<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/slack/{channel_id}/auth_check', params, keyArgs] as const
}

export function useGetV1ProvidersSlackChannelIdAuthCheck<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.providers.slack>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersSlackChannelIdAuthCheckKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.providers
          .slack(params)
          .auth_check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProvidersSlackChannelIdAuthCheck<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.providers.slack>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersSlackChannelIdAuthCheckKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.providers
          .slack(params)
          .auth_check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UsersBulkDeleteKey() {
  return ['v1', '/v1/users/bulk/delete', 'POST'] as const
}

export function usePostV1UsersBulkDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.bulk.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.bulk.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.bulk.delete.post>[0]
      options?: Parameters<typeof client.v1.users.bulk.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersBulkDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.bulk.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.bulk.delete.post>[0]
        options?: Parameters<typeof client.v1.users.bulk.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.bulk.delete.post>[0]
            options?: Parameters<typeof client.v1.users.bulk.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.bulk.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1NotifyCancelKey() {
  return ['v1', '/v1/notify/cancel', 'POST'] as const
}

export function usePostV1NotifyCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notify.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.notify.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.notify.cancel.post>[0]
      options?: Parameters<typeof client.v1.notify.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotifyCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.notify.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.notify.cancel.post>[0]
        options?: Parameters<typeof client.v1.notify.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.notify.cancel.post>[0]
            options?: Parameters<typeof client.v1.notify.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notify.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeKey() {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}/channel_types/{type}',
    'PUT',
  ] as const
}

export function usePutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['channel_types']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['channel_types']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['channel_types']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['channel_types']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['channel_types']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['channel_types']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['channel_types']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['channel_types']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
                >['channel_types']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
                >['channel_types']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .channel_types(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesKey() {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}/channel_types',
    'PUT',
  ] as const
}

export function usePutV1ObjectsCollectionObjectIdPreferencesIdChannelTypes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
        >['channel_types']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['channel_types']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['channel_types']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['channel_types']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
            >['channel_types']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['channel_types']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
          >['channel_types']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['channel_types']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['channel_types']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .channel_types.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UsersBulkIdentifyKey() {
  return ['v1', '/v1/users/bulk/identify', 'POST'] as const
}

export function usePostV1UsersBulkIdentify<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.bulk.identify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.bulk.identify.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.bulk.identify.post>[0]
      options?: Parameters<typeof client.v1.users.bulk.identify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersBulkIdentifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.bulk.identify.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.bulk.identify.post>[0]
        options?: Parameters<typeof client.v1.users.bulk.identify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.bulk.identify.post>[0]
            options?: Parameters<typeof client.v1.users.bulk.identify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.bulk.identify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TenantsBulkSetKey() {
  return ['v1', '/v1/tenants/bulk/set', 'POST'] as const
}

export function usePostV1TenantsBulkSet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tenants.bulk.set.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tenants.bulk.set.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.tenants.bulk.set.post>[0]
      options?: Parameters<typeof client.v1.tenants.bulk.set.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TenantsBulkSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tenants.bulk.set.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.tenants.bulk.set.post>[0]
        options?: Parameters<typeof client.v1.tenants.bulk.set.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.tenants.bulk.set.post>[0]
            options?: Parameters<typeof client.v1.tenants.bulk.set.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tenants.bulk.set.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudiencesKeyMembersKey(params: Parameters<typeof client.v1.audiences>[0]) {
  return ['v1', '/v1/audiences/{key}/members', params] as const
}

export function useGetV1AudiencesKeyMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudiencesKeyMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audiences(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudiencesKeyMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudiencesKeyMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audiences(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AudiencesKeyMembersKey() {
  return ['v1', '/v1/audiences/{key}/members', 'POST'] as const
}

export function usePostV1AudiencesKeyMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AudiencesKeyMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .audiences(params)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AudiencesKeyMembersKey() {
  return ['v1', '/v1/audiences/{key}/members', 'DELETE'] as const
}

export function useDeleteV1AudiencesKeyMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AudiencesKeyMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .audiences(params)
          .members.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1MessagesMessageIdArchivedKey() {
  return ['v1', '/v1/messages/{message_id}/archived', 'PUT'] as const
}

export function usePutV1MessagesMessageIdArchived<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MessagesMessageIdArchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages(params).archived.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MessagesMessageIdArchivedKey() {
  return ['v1', '/v1/messages/{message_id}/archived', 'DELETE'] as const
}

export function useDeleteV1MessagesMessageIdArchived<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MessagesMessageIdArchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .messages(params)
          .archived.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsKeyTriggerKey() {
  return ['v1', '/v1/workflows/{key}/trigger', 'POST'] as const
}

export function usePostV1WorkflowsKeyTrigger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['trigger']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['trigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsKeyTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['trigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workflows(params)
          .trigger.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdGuidesMessagesMessageIdArchivedKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/{message_id}/archived', 'PUT'] as const
}

export function usePutV1UsersUserIdGuidesMessagesMessageIdArchived<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['guides']['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdGuidesMessagesMessageIdArchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.users>['guides']['messages']
              >['archived']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.users>['guides']['messages']
              >['archived']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .guides.messages(params2)
          .archived.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TenantsBulkDeleteKey() {
  return ['v1', '/v1/tenants/bulk/delete', 'POST'] as const
}

export function usePostV1TenantsBulkDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tenants.bulk.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.tenants.bulk.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.tenants.bulk.delete.post>[0]
      options: Parameters<typeof client.v1.tenants.bulk.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TenantsBulkDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.tenants.bulk.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.tenants.bulk.delete.post>[0]
        options: Parameters<typeof client.v1.tenants.bulk.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.tenants.bulk.delete.post>[0]
            options: Parameters<typeof client.v1.tenants.bulk.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tenants.bulk.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MessagesMessageIdUnreadKey() {
  return ['v1', '/v1/messages/{message_id}/unread', 'DELETE'] as const
}

export function useDeleteV1MessagesMessageIdUnread<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unread']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unread']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MessagesMessageIdUnreadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unread']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .messages(params)
          .unread.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersUserIdKey(params: Parameters<typeof client.v1.users>[0]) {
  return ['v1', '/v1/users/{user_id}', params] as const
}

export function useGetV1UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1UsersUserIdKey() {
  return ['v1', '/v1/users/{user_id}', 'PUT'] as const
}

export function usePutV1UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UsersUserIdKey() {
  return ['v1', '/v1/users/{user_id}', 'DELETE'] as const
}

export function useDeleteV1UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1MessagesBatchInteractedKey() {
  return ['v1', '/v1/messages/batch/interacted', 'POST'] as const
}

export function usePostV1MessagesBatchInteracted<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.messages.batch.interacted.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.interacted.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.messages.batch.interacted.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.interacted.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MessagesBatchInteractedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.messages.batch.interacted.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.messages.batch.interacted.post>[0]
        options?: Parameters<typeof client.v1.messages.batch.interacted.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.messages.batch.interacted.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.interacted.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages.batch.interacted.post(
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

export function getGetV1TenantsIdKey(
  params: Parameters<typeof client.v1.tenants>[0],
  options?: Parameters<ReturnType<typeof client.v1.tenants>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tenants/{id}', params, keyArgs] as const
}

export function useGetV1TenantsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tenants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tenants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TenantsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tenants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TenantsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tenants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tenants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TenantsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tenants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1TenantsIdKey() {
  return ['v1', '/v1/tenants/{id}', 'PUT'] as const
}

export function usePutV1TenantsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tenants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tenants>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tenants>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TenantsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tenants>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tenants>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tenants>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tenants>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tenants(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TenantsIdKey() {
  return ['v1', '/v1/tenants/{id}', 'DELETE'] as const
}

export function useDeleteV1TenantsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tenants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TenantsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tenants(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdGuidesMessagesSeenKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/seen', 'PUT'] as const
}

export function usePutV1UsersUserIdGuidesMessagesSeen<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdGuidesMessagesSeenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .guides.messages.seen.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MessagesMessageIdUnseenKey() {
  return ['v1', '/v1/messages/{message_id}/unseen', 'DELETE'] as const
}

export function useDeleteV1MessagesMessageIdUnseen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unseen']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unseen']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MessagesMessageIdUnseenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unseen']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .messages(params)
          .unseen.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObjectsCollectionObjectIdSubscriptionsKey(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/subscriptions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1ObjectsCollectionObjectIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionObjectIdSubscriptionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObjectsCollectionObjectIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionObjectIdSubscriptionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ObjectsCollectionObjectIdSubscriptionsKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/subscriptions', 'POST'] as const
}

export function usePostV1ObjectsCollectionObjectIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObjectsCollectionObjectIdSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ObjectsCollectionObjectIdSubscriptionsKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/subscriptions', 'DELETE'] as const
}

export function useDeleteV1ObjectsCollectionObjectIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ObjectsCollectionObjectIdSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .subscriptions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyKey() {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}/workflows/{key}',
    'PUT',
  ] as const
}

export function usePutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['workflows']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['workflows']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['workflows']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['workflows']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['workflows']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
              >['workflows']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['workflows']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['workflows']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
                >['workflows']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
                >['workflows']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .workflows(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1MessagesMessageIdReadKey() {
  return ['v1', '/v1/messages/{message_id}/read', 'PUT'] as const
}

export function usePutV1MessagesMessageIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MessagesMessageIdReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages(params).read.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MessagesMessageIdReadKey() {
  return ['v1', '/v1/messages/{message_id}/read', 'DELETE'] as const
}

export function useDeleteV1MessagesMessageIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MessagesMessageIdReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages(params).read.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersUserIdPreferenceCenterConfigKey(
  params: Parameters<typeof client.v1.users>[0],
) {
  return ['v1', '/v1/users/{user_id}/preference_center/config', params] as const
}

export function useGetV1UsersUserIdPreferenceCenterConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.users>['preference_center']['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdPreferenceCenterConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .preference_center.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdPreferenceCenterConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.users>['preference_center']['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdPreferenceCenterConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .preference_center.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersUserIdChannelDataChannelIdKey(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0],
) {
  return ['v1', '/v1/users/{user_id}/channel_data/{channel_id}', params, params2] as const
}

export function useGetV1UsersUserIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdChannelDataChannelIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .channel_data(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdChannelDataChannelIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .channel_data(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1UsersUserIdChannelDataChannelIdKey() {
  return ['v1', '/v1/users/{user_id}/channel_data/{channel_id}', 'PUT'] as const
}

export function usePutV1UsersUserIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdChannelDataChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .channel_data(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UsersUserIdChannelDataChannelIdKey() {
  return ['v1', '/v1/users/{user_id}/channel_data/{channel_id}', 'DELETE'] as const
}

export function useDeleteV1UsersUserIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersUserIdChannelDataChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .channel_data(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdPreferencesIdWorkflowsKeyKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/workflows/{key}', 'PUT'] as const
}

export function usePutV1UsersUserIdPreferencesIdWorkflowsKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdPreferencesIdWorkflowsKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .workflows(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SchedulesKey(options: Parameters<typeof client.v1.schedules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/schedules', keyArgs] as const
}

export function useGetV1Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.schedules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.schedules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1SchedulesKey() {
  return ['v1', '/v1/schedules', 'PUT'] as const
}

export function usePutV1Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.schedules.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.schedules.put>[0]
      options?: Parameters<typeof client.v1.schedules.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.schedules.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.schedules.put>[0]
        options?: Parameters<typeof client.v1.schedules.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.schedules.put>[0]
            options?: Parameters<typeof client.v1.schedules.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.schedules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SchedulesKey() {
  return ['v1', '/v1/schedules', 'POST'] as const
}

export function usePostV1Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.schedules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.schedules.post>[0]
      options?: Parameters<typeof client.v1.schedules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.schedules.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.schedules.post>[0]
        options?: Parameters<typeof client.v1.schedules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.schedules.post>[0]
            options?: Parameters<typeof client.v1.schedules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.schedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1SchedulesKey() {
  return ['v1', '/v1/schedules', 'DELETE'] as const
}

export function useDeleteV1Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.schedules.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.schedules.delete>[0]
      options?: Parameters<typeof client.v1.schedules.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.schedules.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.schedules.delete>[0]
        options?: Parameters<typeof client.v1.schedules.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.schedules.delete>[0]
            options?: Parameters<typeof client.v1.schedules.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.schedules.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObjectsCollectionObjectIdPreferencesIdKey(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
) {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1ObjectsCollectionObjectIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionObjectIdPreferencesIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObjectsCollectionObjectIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionObjectIdPreferencesIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/preferences/{id}', 'PUT'] as const
}

export function usePutV1ObjectsCollectionObjectIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObjectsCollectionObjectIdPreferencesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ObjectsCollectionObjectIdPreferencesIdKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/preferences/{id}', 'DELETE'] as const
}

export function useDeleteV1ObjectsCollectionObjectIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ObjectsCollectionObjectIdPreferencesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .preferences(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1UsersUserIdGuidesMessagesMessageIdSeenKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/{message_id}/seen', 'PUT'] as const
}

export function usePutV1UsersUserIdGuidesMessagesMessageIdSeen<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['guides']['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdGuidesMessagesMessageIdSeenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .guides.messages(params2)
          .seen.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObjectsCollectionBulkSetKey() {
  return ['v1', '/v1/objects/{collection}/bulk/set', 'POST'] as const
}

export function usePostV1ObjectsCollectionBulkSet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObjectsCollectionBulkSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.objects(params).bulk.set.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1IntegrationsHightouchEmbeddedDestinationKey() {
  return ['v1', '/v1/integrations/hightouch/embedded-destination', 'POST'] as const
}

export function usePostV1IntegrationsHightouchEmbeddedDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.integrations.hightouch)['embedded-destination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.integrations.hightouch)['embedded-destination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.integrations.hightouch)['embedded-destination']['post']>[0]
      options?: Parameters<
        (typeof client.v1.integrations.hightouch)['embedded-destination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1IntegrationsHightouchEmbeddedDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.integrations.hightouch)['embedded-destination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.integrations.hightouch)['embedded-destination']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1.integrations.hightouch)['embedded-destination']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.integrations.hightouch)['embedded-destination']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.integrations.hightouch)['embedded-destination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.integrations.hightouch['embedded-destination'].post(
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

export function getPostV1MessagesBatchUnseenKey() {
  return ['v1', '/v1/messages/batch/unseen', 'POST'] as const
}

export function usePostV1MessagesBatchUnseen<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.unseen.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.unseen.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.messages.batch.unseen.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.unseen.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MessagesBatchUnseenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.messages.batch.unseen.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.messages.batch.unseen.post>[0]
        options?: Parameters<typeof client.v1.messages.batch.unseen.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.messages.batch.unseen.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.unseen.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages.batch.unseen.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObjectsCollectionIdSchedulesKey(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/objects/{collection}/{id}/schedules', params, params2, keyArgs] as const
}

export function useGetV1ObjectsCollectionIdSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionIdSchedulesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObjectsCollectionIdSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionIdSchedulesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1SchedulesBulkCreateKey() {
  return ['v1', '/v1/schedules/bulk/create', 'POST'] as const
}

export function usePostV1SchedulesBulkCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.bulk.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.schedules.bulk.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.schedules.bulk.create.post>[0]
      options?: Parameters<typeof client.v1.schedules.bulk.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SchedulesBulkCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.schedules.bulk.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.schedules.bulk.create.post>[0]
        options?: Parameters<typeof client.v1.schedules.bulk.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.schedules.bulk.create.post>[0]
            options?: Parameters<typeof client.v1.schedules.bulk.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.schedules.bulk.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObjectsCollectionObjectIdChannelDataChannelIdKey(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0],
) {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/channel_data/{channel_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1ObjectsCollectionObjectIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionObjectIdChannelDataChannelIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .channel_data(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObjectsCollectionObjectIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObjectsCollectionObjectIdChannelDataChannelIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .channel_data(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ObjectsCollectionObjectIdChannelDataChannelIdKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/channel_data/{channel_id}', 'PUT'] as const
}

export function usePutV1ObjectsCollectionObjectIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObjectsCollectionObjectIdChannelDataChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .channel_data(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ObjectsCollectionObjectIdChannelDataChannelIdKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/channel_data/{channel_id}', 'DELETE'] as const
}

export function useDeleteV1ObjectsCollectionObjectIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  params2: Parameters<ReturnType<typeof client.v1.objects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ObjectsCollectionObjectIdChannelDataChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)(params2)
          .channel_data(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1MessagesBatchUnreadKey() {
  return ['v1', '/v1/messages/batch/unread', 'POST'] as const
}

export function usePostV1MessagesBatchUnread<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.unread.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.unread.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.messages.batch.unread.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.unread.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MessagesBatchUnreadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.messages.batch.unread.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.messages.batch.unread.post>[0]
        options?: Parameters<typeof client.v1.messages.batch.unread.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.messages.batch.unread.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.unread.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages.batch.unread.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProvidersSlackChannelIdChannelsKey(
  params: Parameters<typeof client.v1.providers.slack>[0],
  options: Parameters<ReturnType<typeof client.v1.providers.slack>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/slack/{channel_id}/channels', params, keyArgs] as const
}

export function useGetV1ProvidersSlackChannelIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.providers.slack>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.providers.slack>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersSlackChannelIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.providers.slack(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProvidersSlackChannelIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.providers.slack>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.providers.slack>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProvidersSlackChannelIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.providers.slack(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowRecipientRunsKey(
  options?: Parameters<typeof client.v1.workflow_recipient_runs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflow_recipient_runs', keyArgs] as const
}

export function useGetV1WorkflowRecipientRuns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflow_recipient_runs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowRecipientRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflow_recipient_runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowRecipientRuns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflow_recipient_runs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowRecipientRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflow_recipient_runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MessagesBatchSeenKey() {
  return ['v1', '/v1/messages/batch/seen', 'POST'] as const
}

export function usePostV1MessagesBatchSeen<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.seen.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.seen.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.messages.batch.seen.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.seen.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MessagesBatchSeenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.messages.batch.seen.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.messages.batch.seen.post>[0]
        options?: Parameters<typeof client.v1.messages.batch.seen.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.messages.batch.seen.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.seen.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages.batch.seen.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UsersBulkPreferencesKey() {
  return ['v1', '/v1/users/bulk/preferences', 'POST'] as const
}

export function usePostV1UsersBulkPreferences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.users.bulk.preferences.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.bulk.preferences.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.bulk.preferences.post>[0]
      options?: Parameters<typeof client.v1.users.bulk.preferences.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersBulkPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.bulk.preferences.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.bulk.preferences.post>[0]
        options?: Parameters<typeof client.v1.users.bulk.preferences.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.bulk.preferences.post>[0]
            options?: Parameters<typeof client.v1.users.bulk.preferences.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.bulk.preferences.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1MessagesBatchReadKey() {
  return ['v1', '/v1/messages/batch/read', 'POST'] as const
}

export function usePostV1MessagesBatchRead<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.read.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.read.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.messages.batch.read.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.read.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MessagesBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.messages.batch.read.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.messages.batch.read.post>[0]
        options?: Parameters<typeof client.v1.messages.batch.read.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.messages.batch.read.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.read.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.messages.batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MessagesBatchContentKey(
  options: Parameters<typeof client.v1.messages.batch.content.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages/batch/content', keyArgs] as const
}

export function useGetV1MessagesBatchContent<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.messages.batch.content.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesBatchContentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages.batch.content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MessagesBatchContent<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.messages.batch.content.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesBatchContentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages.batch.content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1MessagesMessageIdDeliveryLogsKey(
  params: Parameters<typeof client.v1.messages>[0],
  options?: Parameters<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages/{message_id}/delivery_logs', params, keyArgs] as const
}

export function useGetV1MessagesMessageIdDeliveryLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdDeliveryLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).delivery_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MessagesMessageIdDeliveryLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdDeliveryLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).delivery_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1UsersUserIdGuidesMessagesMessageIdInteractedKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/{message_id}/interacted', 'PUT'] as const
}

export function usePutV1UsersUserIdGuidesMessagesMessageIdInteracted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['interacted']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['guides']['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.users>['guides']['messages']
            >['interacted']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['interacted']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['interacted']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdGuidesMessagesMessageIdInteractedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.users>['guides']['messages']
            >['interacted']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['interacted']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['interacted']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.users>['guides']['messages']
              >['interacted']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.users>['guides']['messages']
              >['interacted']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .guides.messages(params2)
          .interacted.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MessagesMessageIdKey(params: Parameters<typeof client.v1.messages>[0]) {
  return ['v1', '/v1/messages/{message_id}', params] as const
}

export function useGetV1MessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessagesMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ChannelsChannelIdMessagesBulkActionKey() {
  return ['v1', '/v1/channels/{channel_id}/messages/bulk/{action}', 'POST'] as const
}

export function usePostV1ChannelsChannelIdMessagesBulkAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.channels>[0],
  params2: Parameters<ReturnType<typeof client.v1.channels>['messages']['bulk']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ChannelsChannelIdMessagesBulkActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .channels(params)
          .messages.bulk(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MessagesMessageIdUnarchivedKey() {
  return ['v1', '/v1/messages/{message_id}/unarchived', 'DELETE'] as const
}

export function useDeleteV1MessagesMessageIdUnarchived<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unarchived']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unarchived']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MessagesMessageIdUnarchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unarchived']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .messages(params)
          .unarchived.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BulkOperationsIdKey(
  params: Parameters<typeof client.v1.bulk_operations>[0],
) {
  return ['v1', '/v1/bulk_operations/{id}', params] as const
}

export function useGetV1BulkOperationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bulk_operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bulk_operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BulkOperationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bulk_operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BulkOperationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bulk_operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bulk_operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BulkOperationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bulk_operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersUserIdPreferencesKey(params: Parameters<typeof client.v1.users>[0]) {
  return ['v1', '/v1/users/{user_id}/preferences', params] as const
}

export function useGetV1UsersUserIdPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['preferences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdPreferencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['preferences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdPreferencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersUserIdPreferencesIdKey(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{user_id}/preferences/{id}', params, params2, keyArgs] as const
}

export function useGetV1UsersUserIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdPreferencesIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersUserIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersUserIdPreferencesIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1UsersUserIdPreferencesIdKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}', 'PUT'] as const
}

export function usePutV1UsersUserIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1UsersUserIdPreferencesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UsersUserIdPreferencesIdKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}', 'DELETE'] as const
}

export function useDeleteV1UsersUserIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.v1.users>['preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersUserIdPreferencesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .preferences(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObjectsCollectionBulkSubscriptionsAddKey() {
  return ['v1', '/v1/objects/{collection}/bulk/subscriptions/add', 'POST'] as const
}

export function usePostV1ObjectsCollectionBulkSubscriptionsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.objects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObjectsCollectionBulkSubscriptionsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .objects(params)
          .bulk.subscriptions.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UsersUserIdPreferenceCenterSignedUrlKey() {
  return ['v1', '/v1/users/{user_id}/preference_center/signed_url', 'POST'] as const
}

export function usePostV1UsersUserIdPreferenceCenterSignedUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersUserIdPreferenceCenterSignedUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .preference_center.signed_url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
