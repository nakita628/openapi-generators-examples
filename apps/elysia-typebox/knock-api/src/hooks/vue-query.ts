import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ObjectsCollectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
) {
  return ['v1', '/v1/objects/{collection}/{id}', toValue(params), toValue(params2)] as const
}

export function getV1ObjectsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ObjectsCollectionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ObjectsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ObjectsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ObjectsCollectionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .objects(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ObjectsCollectionIdMutationKey() {
  return ['v1', '/v1/objects/{collection}/{id}', 'PUT'] as const
}

export function getPutV1ObjectsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ObjectsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['put']>[1]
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
  const mutationDefaults = getPutV1ObjectsCollectionIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ObjectsCollectionIdMutationKey() {
  return ['v1', '/v1/objects/{collection}/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ObjectsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ObjectsCollectionIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdGuidesMessagesInteractedMutationKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/interacted', 'PUT'] as const
}

export function getPutV1UsersUserIdGuidesMessagesInteractedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdGuidesMessagesInteractedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .guides.messages.interacted.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1UsersUserIdGuidesMessagesInteracted<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['interacted']['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdGuidesMessagesInteractedMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1IntegrationsCensusCustomDestinationMutationKey() {
  return ['v1', '/v1/integrations/census/custom-destination', 'POST'] as const
}

export function getPostV1IntegrationsCensusCustomDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.integrations.census)['custom-destination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.integrations.census)['custom-destination']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.integrations.census)['custom-destination']['post']>[0]
      options?: Parameters<(typeof client.v1.integrations.census)['custom-destination']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1IntegrationsCensusCustomDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.integrations.census['custom-destination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1IntegrationsCensusCustomDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.integrations.census)['custom-destination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v1.integrations.census)['custom-destination']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v1.integrations.census)['custom-destination']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.integrations.census)['custom-destination']['post']
            >[1]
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
  const mutationDefaults = getPostV1IntegrationsCensusCustomDestinationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersUserIdSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{user_id}/subscriptions', toValue(params), keyArgs] as const
}

export function getV1UsersUserIdSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['subscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdSubscriptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdSubscriptionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1WorkflowsKeyCancelMutationKey() {
  return ['v1', '/v1/workflows/{key}/cancel', 'POST'] as const
}

export function getPostV1WorkflowsKeyCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsKeyCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsKeyCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['cancel']['post']>[1]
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
  const mutationDefaults = getPostV1WorkflowsKeyCancelMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdGuidesMessagesArchivedMutationKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/archived', 'PUT'] as const
}

export function getPutV1UsersUserIdGuidesMessagesArchivedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdGuidesMessagesArchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .guides.messages.archived.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1UsersUserIdGuidesMessagesArchived<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['archived']['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdGuidesMessagesArchivedMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1UsersUserIdGuidesMessagesArchivedMutationKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/archived', 'DELETE'] as const
}

export function getDeleteV1UsersUserIdGuidesMessagesArchivedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersUserIdGuidesMessagesArchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .guides.messages.archived.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersUserIdGuidesMessagesArchived<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['archived']['delete']
            >[1]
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
  const mutationDefaults = getDeleteV1UsersUserIdGuidesMessagesArchivedMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdPreferencesIdChannelTypesMutationKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/channel_types', 'PUT'] as const
}

export function getPutV1UsersUserIdPreferencesIdChannelTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdPreferencesIdChannelTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences(toValue(params2))
        .channel_types.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.users>['preferences']
                >['channel_types']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdPreferencesIdChannelTypesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesMutationKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/preferences/{id}/categories', 'PUT'] as const
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences(toValue(params3))
        .categories.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MessagesQueryKey(options?: Parameters<typeof client.v1.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages', keyArgs] as const
}

export function getV1MessagesQueryOptions(options?: Parameters<typeof client.v1.messages.get>[0]) {
  return {
    queryKey: getV1MessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Messages<
  TData = Extract<Awaited<ReturnType<typeof client.v1.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.messages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.messages.get>>, { error: null }>['data'],
          ReturnType<typeof getV1MessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.messages.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdPreferencesIdChannelTypesTypeMutationKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/channel_types/{type}', 'PUT'] as const
}

export function getPutV1UsersUserIdPreferencesIdChannelTypesTypeMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdPreferencesIdChannelTypesTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences(toValue(params2))
        .channel_types(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['channel_types']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPutV1UsersUserIdPreferencesIdChannelTypesTypeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProvidersMsTeamsChannelIdChannelsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/ms-teams/{channel_id}/channels', toValue(params), keyArgs] as const
}

export function getV1ProvidersMsTeamsChannelIdChannelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProvidersMsTeamsChannelIdChannelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.providers['ms-teams'](toValue(params)).channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProvidersMsTeamsChannelIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProvidersMsTeamsChannelIdChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProvidersMsTeamsChannelIdChannelsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.providers['ms-teams'](toValue(params)).channels.get(
          { ...clientOptions, fetch: { ...clientOptions.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1MessagesMessageIdInteractedMutationKey() {
  return ['v1', '/v1/messages/{message_id}/interacted', 'PUT'] as const
}

export function getPutV1MessagesMessageIdInteractedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['interacted']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['interacted']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MessagesMessageIdInteractedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .messages(toValue(params))
        .interacted.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MessagesMessageIdInteracted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['interacted']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['interacted']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['interacted']['put']>[1]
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
  const mutationDefaults = getPutV1MessagesMessageIdInteractedMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MessagesMessageIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.messages>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages/{message_id}/events', toValue(params), keyArgs] as const
}

export function getV1MessagesMessageIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.messages>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MessagesMessageIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .messages(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MessagesMessageIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MessagesMessageIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.messages>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MessagesMessageIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .messages(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UsersUserIdMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{user_id}/messages', toValue(params), keyArgs] as const
}

export function getV1UsersUserIdMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProvidersSlackChannelIdRevokeAccessMutationKey() {
  return ['v1', '/v1/providers/slack/{channel_id}/revoke_access', 'PUT'] as const
}

export function getPutV1ProvidersSlackChannelIdRevokeAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.providers.slack>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>[0]
      options: Parameters<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProvidersSlackChannelIdRevokeAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.providers
        .slack(toValue(params))
        .revoke_access.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProvidersSlackChannelIdRevokeAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.providers.slack>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v1.providers.slack>['revoke_access']['put']
            >[1]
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
  const mutationDefaults = getPutV1ProvidersSlackChannelIdRevokeAccessMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ObjectsCollectionBulkDeleteMutationKey() {
  return ['v1', '/v1/objects/{collection}/bulk/delete', 'POST'] as const
}

export function getPostV1ObjectsCollectionBulkDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectsCollectionBulkDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))
        .bulk.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObjectsCollectionBulkDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['delete']['post']>[1]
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
  const mutationDefaults = getPostV1ObjectsCollectionBulkDeleteMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdPreferencesIdWorkflowsMutationKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/workflows', 'PUT'] as const
}

export function getPutV1UsersUserIdPreferencesIdWorkflowsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdPreferencesIdWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences(toValue(params2))
        .workflows.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1UsersUserIdPreferencesIdWorkflows<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdPreferencesIdWorkflowsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersUserIdGuidesChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['guides']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/users/{user_id}/guides/{channel_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1UsersUserIdGuidesChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['guides']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdGuidesChannelIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .guides(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdGuidesChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['guides']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdGuidesChannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['guides']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1UsersUserIdGuidesChannelIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .guides(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UsersUserIdSchedulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{user_id}/schedules', toValue(params), keyArgs] as const
}

export function getV1UsersUserIdSchedulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['schedules']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdSchedulesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['schedules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdSchedulesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .schedules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyMutationKey() {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}/categories/{key}',
    'PUT',
  ] as const
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['categories']
    >[0]
  >,
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['categories']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['categories']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences(toValue(params3))
        .categories(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['categories']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults =
    getPutV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdPreferencesIdCategoriesKeyMutationKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/categories/{key}', 'PUT'] as const
}

export function getPutV1UsersUserIdPreferencesIdCategoriesKeyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdPreferencesIdCategoriesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences(toValue(params2))
        .categories(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPutV1UsersUserIdPreferencesIdCategoriesKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MessagesMessageIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
) {
  return ['v1', '/v1/messages/{message_id}/content', toValue(params)] as const
}

export function getV1MessagesMessageIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.messages>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MessagesMessageIdContentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .messages(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MessagesMessageIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MessagesMessageIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.messages>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MessagesMessageIdContentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .messages(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProvidersMsTeamsChannelIdAuthCheckQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/ms-teams/{channel_id}/auth_check', toValue(params), keyArgs] as const
}

export function getV1ProvidersMsTeamsChannelIdAuthCheckQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProvidersMsTeamsChannelIdAuthCheckQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.providers['ms-teams'](toValue(params)).auth_check.get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useV1ProvidersMsTeamsChannelIdAuthCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProvidersMsTeamsChannelIdAuthCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.v1.providers)['ms-teams']>['auth_check']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProvidersMsTeamsChannelIdAuthCheckQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.providers['ms-teams'](
          toValue(params),
        ).auth_check.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProvidersMsTeamsChannelIdRevokeAccessMutationKey() {
  return ['v1', '/v1/providers/ms-teams/{channel_id}/revoke_access', 'PUT'] as const
}

export function getPutV1ProvidersMsTeamsChannelIdRevokeAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProvidersMsTeamsChannelIdRevokeAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.providers['ms-teams'](
        toValue(params),
      ).revoke_access.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProvidersMsTeamsChannelIdRevokeAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v1.providers)['ms-teams']>['revoke_access']['put']
            >[1]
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
  const mutationDefaults = getPutV1ProvidersMsTeamsChannelIdRevokeAccessMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersUserIdFeedsIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['feeds']>[0]>,
) {
  return [
    'v1',
    '/v1/users/{user_id}/feeds/{id}/settings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1UsersUserIdFeedsIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['feeds']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdFeedsIdSettingsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .feeds(toValue(params2))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdFeedsIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['feeds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdFeedsIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.users>['feeds']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdFeedsIdSettingsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .feeds(toValue(params2))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdGuidesEngagementsResetMutationKey() {
  return ['v1', '/v1/users/{user_id}/guides/engagements/reset', 'PUT'] as const
}

export function getPutV1UsersUserIdGuidesEngagementsResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdGuidesEngagementsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .guides.engagements.reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1UsersUserIdGuidesEngagementsReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['engagements']['reset']['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdGuidesEngagementsResetMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObjectsCollectionObjectIdPreferencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
) {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ObjectsCollectionObjectIdPreferencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ObjectsCollectionObjectIdPreferencesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ObjectsCollectionObjectIdPreferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ObjectsCollectionObjectIdPreferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ObjectsCollectionObjectIdPreferencesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .objects(toValue(params))(toValue(params2))
          .preferences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1MessagesMessageIdActivitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.messages>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages/{message_id}/activities', toValue(params), keyArgs] as const
}

export function getV1MessagesMessageIdActivitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.messages>['activities']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MessagesMessageIdActivitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .messages(toValue(params))
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MessagesMessageIdActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['activities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MessagesMessageIdActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.messages>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MessagesMessageIdActivitiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .messages(toValue(params))
          .activities.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TenantsQueryKey(options?: Parameters<typeof client.v1.tenants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tenants', keyArgs] as const
}

export function getV1TenantsQueryOptions(options?: Parameters<typeof client.v1.tenants.get>[0]) {
  return {
    queryKey: getV1TenantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.tenants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Tenants<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tenants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tenants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tenants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.tenants.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TenantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tenants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TenantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.tenants.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsMutationKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/preferences/{id}/workflows', 'PUT'] as const
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences(toValue(params3))
        .workflows.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObjectsCollectionIdMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/objects/{collection}/{id}/messages',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ObjectsCollectionIdMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ObjectsCollectionIdMessagesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ObjectsCollectionIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ObjectsCollectionIdMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ObjectsCollectionIdMessagesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .objects(toValue(params))(toValue(params2))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1NotifyMutationKey() {
  return ['v1', '/v1/notify', 'POST'] as const
}

export function getPostV1NotifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.notify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.notify.post>[0]
      options?: Parameters<typeof client.v1.notify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Notify<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.notify.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.notify.post>[0]
            options?: Parameters<typeof client.v1.notify.post>[1]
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
  const mutationDefaults = getPostV1NotifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1MessagesBatchArchivedMutationKey() {
  return ['v1', '/v1/messages/batch/archived', 'POST'] as const
}

export function getPostV1MessagesBatchArchivedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.messages.batch.archived.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.archived.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.messages.batch.archived.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.archived.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MessagesBatchArchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages.batch.archived.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MessagesBatchArchived<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.messages.batch.archived.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.messages.batch.archived.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.messages.batch.archived.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.archived.post>[1]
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
  const mutationDefaults = getPostV1MessagesBatchArchivedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersUserIdFeedsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['feeds']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/users/{user_id}/feeds/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1UsersUserIdFeedsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['feeds']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdFeedsIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .feeds(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdFeedsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['feeds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdFeedsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['feeds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdFeedsIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .feeds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1MessagesBatchUnarchivedMutationKey() {
  return ['v1', '/v1/messages/batch/unarchived', 'POST'] as const
}

export function getPostV1MessagesBatchUnarchivedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.messages.batch.unarchived.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.unarchived.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.messages.batch.unarchived.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.unarchived.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MessagesBatchUnarchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages.batch.unarchived.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MessagesBatchUnarchived<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.messages.batch.unarchived.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.messages.batch.unarchived.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.messages.batch.unarchived.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.unarchived.post>[1]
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
  const mutationDefaults = getPostV1MessagesBatchUnarchivedMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProvidersMsTeamsChannelIdTeamsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/ms-teams/{channel_id}/teams', toValue(params), keyArgs] as const
}

export function getV1ProvidersMsTeamsChannelIdTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProvidersMsTeamsChannelIdTeamsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.providers['ms-teams'](toValue(params)).teams.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProvidersMsTeamsChannelIdTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.providers)['ms-teams']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProvidersMsTeamsChannelIdTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1.providers)['ms-teams']>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProvidersMsTeamsChannelIdTeamsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.providers['ms-teams'](toValue(params)).teams.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1UsersUserIdMergeMutationKey() {
  return ['v1', '/v1/users/{user_id}/merge', 'POST'] as const
}

export function getPostV1UsersUserIdMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersUserIdMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(toValue(params)).merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UsersUserIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['merge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['merge']['post']>[1]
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
  const mutationDefaults = getPostV1UsersUserIdMergeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ObjectsCollectionBulkSubscriptionsDeleteMutationKey() {
  return ['v1', '/v1/objects/{collection}/bulk/subscriptions/delete', 'POST'] as const
}

export function getPostV1ObjectsCollectionBulkSubscriptionsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectsCollectionBulkSubscriptionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))
        .bulk.subscriptions.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObjectsCollectionBulkSubscriptionsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['delete']['post']
            >[1]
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
  const mutationDefaults = getPostV1ObjectsCollectionBulkSubscriptionsDeleteMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdPreferencesIdCategoriesMutationKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/categories', 'PUT'] as const
}

export function getPutV1UsersUserIdPreferencesIdCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdPreferencesIdCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences(toValue(params2))
        .categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1UsersUserIdPreferencesIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['categories']['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdPreferencesIdCategoriesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObjectsCollectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.objects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/objects/{collection}', toValue(params), keyArgs] as const
}

export function getV1ObjectsCollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.objects>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ObjectsCollectionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .objects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ObjectsCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.objects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ObjectsCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.objects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ObjectsCollectionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .objects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UsersQueryKey(options?: Parameters<typeof client.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users', keyArgs] as const
}

export function getV1UsersQueryOptions(options?: Parameters<typeof client.v1.users.get>[0]) {
  return {
    queryKey: getV1UsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
          ReturnType<typeof getV1UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkflowRecipientRunsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflow_recipient_runs>[0]>,
) {
  return ['v1', '/v1/workflow_recipient_runs/{id}', toValue(params)] as const
}

export function getV1WorkflowRecipientRunsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflow_recipient_runs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkflowRecipientRunsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workflow_recipient_runs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WorkflowRecipientRunsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflow_recipient_runs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkflowRecipientRunsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflow_recipient_runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WorkflowRecipientRunsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workflow_recipient_runs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1MessagesMessageIdSeenMutationKey() {
  return ['v1', '/v1/messages/{message_id}/seen', 'PUT'] as const
}

export function getPutV1MessagesMessageIdSeenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MessagesMessageIdSeenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages(toValue(params)).seen.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MessagesMessageIdSeen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['put']>[1]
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
  const mutationDefaults = getPutV1MessagesMessageIdSeenMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MessagesMessageIdSeenMutationKey() {
  return ['v1', '/v1/messages/{message_id}/seen', 'DELETE'] as const
}

export function getDeleteV1MessagesMessageIdSeenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MessagesMessageIdSeenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages(toValue(params)).seen.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MessagesMessageIdSeen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['seen']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['seen']['delete']>[1]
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
  const mutationDefaults = getDeleteV1MessagesMessageIdSeenMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProvidersSlackChannelIdAuthCheckQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.providers.slack>[0]>,
  options: Parameters<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/slack/{channel_id}/auth_check', toValue(params), keyArgs] as const
}

export function getV1ProvidersSlackChannelIdAuthCheckQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.providers.slack>[0]>,
  options: Parameters<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProvidersSlackChannelIdAuthCheckQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.providers
        .slack(toValue(params))
        .auth_check.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProvidersSlackChannelIdAuthCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.providers.slack>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProvidersSlackChannelIdAuthCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.providers.slack>['auth_check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProvidersSlackChannelIdAuthCheckQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.providers
          .slack(toValue(params))
          .auth_check.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1UsersBulkDeleteMutationKey() {
  return ['v1', '/v1/users/bulk/delete', 'POST'] as const
}

export function getPostV1UsersBulkDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.bulk.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.users.bulk.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.users.bulk.delete.post>[0]
      options?: Parameters<typeof client.v1.users.bulk.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersBulkDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users.bulk.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UsersBulkDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.bulk.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.users.bulk.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.users.bulk.delete.post>[0]
            options?: Parameters<typeof client.v1.users.bulk.delete.post>[1]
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
  const mutationDefaults = getPostV1UsersBulkDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1NotifyCancelMutationKey() {
  return ['v1', '/v1/notify/cancel', 'POST'] as const
}

export function getPostV1NotifyCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notify.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.notify.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.notify.cancel.post>[0]
      options?: Parameters<typeof client.v1.notify.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NotifyCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notify.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NotifyCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notify.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.notify.cancel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.notify.cancel.post>[0]
            options?: Parameters<typeof client.v1.notify.cancel.post>[1]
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
  const mutationDefaults = getPostV1NotifyCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeMutationKey() {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}/channel_types/{type}',
    'PUT',
  ] as const
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['channel_types']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences(toValue(params3))
        .channel_types(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['channel_types']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults =
    getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesMutationKey() {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}/channel_types',
    'PUT',
  ] as const
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences(toValue(params3))
        .channel_types.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults =
    getPutV1ObjectsCollectionObjectIdPreferencesIdChannelTypesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UsersBulkIdentifyMutationKey() {
  return ['v1', '/v1/users/bulk/identify', 'POST'] as const
}

export function getPostV1UsersBulkIdentifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.bulk.identify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.bulk.identify.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.users.bulk.identify.post>[0]
      options?: Parameters<typeof client.v1.users.bulk.identify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersBulkIdentifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users.bulk.identify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UsersBulkIdentify<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.bulk.identify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.users.bulk.identify.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.users.bulk.identify.post>[0]
            options?: Parameters<typeof client.v1.users.bulk.identify.post>[1]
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
  const mutationDefaults = getPostV1UsersBulkIdentifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TenantsBulkSetMutationKey() {
  return ['v1', '/v1/tenants/bulk/set', 'POST'] as const
}

export function getPostV1TenantsBulkSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tenants.bulk.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tenants.bulk.set.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.tenants.bulk.set.post>[0]
      options?: Parameters<typeof client.v1.tenants.bulk.set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TenantsBulkSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tenants.bulk.set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TenantsBulkSet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tenants.bulk.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.tenants.bulk.set.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.tenants.bulk.set.post>[0]
            options?: Parameters<typeof client.v1.tenants.bulk.set.post>[1]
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
  const mutationDefaults = getPostV1TenantsBulkSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AudiencesKeyMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
) {
  return ['v1', '/v1/audiences/{key}/members', toValue(params)] as const
}

export function getV1AudiencesKeyMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AudiencesKeyMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .audiences(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AudiencesKeyMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AudiencesKeyMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AudiencesKeyMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .audiences(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AudiencesKeyMembersMutationKey() {
  return ['v1', '/v1/audiences/{key}/members', 'POST'] as const
}

export function getPostV1AudiencesKeyMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AudiencesKeyMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audiences(toValue(params)).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AudiencesKeyMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['post']>[1]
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
  const mutationDefaults = getPostV1AudiencesKeyMembersMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AudiencesKeyMembersMutationKey() {
  return ['v1', '/v1/audiences/{key}/members', 'DELETE'] as const
}

export function getDeleteV1AudiencesKeyMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AudiencesKeyMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .audiences(toValue(params))
        .members.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AudiencesKeyMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['members']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['members']['delete']>[1]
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
  const mutationDefaults = getDeleteV1AudiencesKeyMembersMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1MessagesMessageIdArchivedMutationKey() {
  return ['v1', '/v1/messages/{message_id}/archived', 'PUT'] as const
}

export function getPutV1MessagesMessageIdArchivedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MessagesMessageIdArchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages(toValue(params)).archived.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MessagesMessageIdArchived<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['put']>[1]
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
  const mutationDefaults = getPutV1MessagesMessageIdArchivedMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MessagesMessageIdArchivedMutationKey() {
  return ['v1', '/v1/messages/{message_id}/archived', 'DELETE'] as const
}

export function getDeleteV1MessagesMessageIdArchivedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MessagesMessageIdArchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .messages(toValue(params))
        .archived.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MessagesMessageIdArchived<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['archived']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['archived']['delete']>[1]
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
  const mutationDefaults = getDeleteV1MessagesMessageIdArchivedMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1WorkflowsKeyTriggerMutationKey() {
  return ['v1', '/v1/workflows/{key}/trigger', 'POST'] as const
}

export function getPostV1WorkflowsKeyTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['trigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsKeyTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(toValue(params)).trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsKeyTrigger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['trigger']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['trigger']['post']>[1]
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
  const mutationDefaults = getPostV1WorkflowsKeyTriggerMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdGuidesMessagesMessageIdArchivedMutationKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/{message_id}/archived', 'PUT'] as const
}

export function getPutV1UsersUserIdGuidesMessagesMessageIdArchivedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.users>['guides']['messages']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['archived']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdGuidesMessagesMessageIdArchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .guides.messages(toValue(params2))
        .archived.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.users>['guides']['messages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.users>['guides']['messages']
                >['archived']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
  const mutationDefaults = getPutV1UsersUserIdGuidesMessagesMessageIdArchivedMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TenantsBulkDeleteMutationKey() {
  return ['v1', '/v1/tenants/bulk/delete', 'POST'] as const
}

export function getPostV1TenantsBulkDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tenants.bulk.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.tenants.bulk.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.tenants.bulk.delete.post>[0]
      options: Parameters<typeof client.v1.tenants.bulk.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TenantsBulkDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tenants.bulk.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TenantsBulkDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tenants.bulk.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.tenants.bulk.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.tenants.bulk.delete.post>[0]
            options: Parameters<typeof client.v1.tenants.bulk.delete.post>[1]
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
  const mutationDefaults = getPostV1TenantsBulkDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MessagesMessageIdUnreadMutationKey() {
  return ['v1', '/v1/messages/{message_id}/unread', 'DELETE'] as const
}

export function getDeleteV1MessagesMessageIdUnreadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unread']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unread']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MessagesMessageIdUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages(toValue(params)).unread.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MessagesMessageIdUnread<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unread']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unread']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['unread']['delete']>[1]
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
  const mutationDefaults = getDeleteV1MessagesMessageIdUnreadMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
) {
  return ['v1', '/v1/users/{user_id}', toValue(params)] as const
}

export function getV1UsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdMutationKey() {
  return ['v1', '/v1/users/{user_id}', 'PUT'] as const
}

export function getPutV1UsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['put']>[1]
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
  const mutationDefaults = getPutV1UsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1UsersUserIdMutationKey() {
  return ['v1', '/v1/users/{user_id}', 'DELETE'] as const
}

export function getDeleteV1UsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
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
  const mutationDefaults = getDeleteV1UsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1MessagesBatchInteractedMutationKey() {
  return ['v1', '/v1/messages/batch/interacted', 'POST'] as const
}

export function getPostV1MessagesBatchInteractedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.messages.batch.interacted.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.interacted.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.messages.batch.interacted.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.interacted.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MessagesBatchInteractedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages.batch.interacted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MessagesBatchInteracted<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.messages.batch.interacted.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.messages.batch.interacted.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.messages.batch.interacted.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.interacted.post>[1]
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
  const mutationDefaults = getPostV1MessagesBatchInteractedMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TenantsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tenants>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.tenants>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tenants/{id}', toValue(params), keyArgs] as const
}

export function getV1TenantsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tenants>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.tenants>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TenantsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .tenants(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TenantsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tenants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TenantsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tenants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TenantsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .tenants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1TenantsIdMutationKey() {
  return ['v1', '/v1/tenants/{id}', 'PUT'] as const
}

export function getPutV1TenantsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tenants>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tenants>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tenants>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TenantsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tenants(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TenantsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tenants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.tenants>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tenants>['put']>[1]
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
  const mutationDefaults = getPutV1TenantsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TenantsIdMutationKey() {
  return ['v1', '/v1/tenants/{id}', 'DELETE'] as const
}

export function getDeleteV1TenantsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tenants>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TenantsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tenants(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TenantsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tenants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tenants>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tenants>['delete']>[1]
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
  const mutationDefaults = getDeleteV1TenantsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdGuidesMessagesSeenMutationKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/seen', 'PUT'] as const
}

export function getPutV1UsersUserIdGuidesMessagesSeenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdGuidesMessagesSeenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .guides.messages.seen.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1UsersUserIdGuidesMessagesSeen<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['guides']['messages']['seen']['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdGuidesMessagesSeenMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MessagesMessageIdUnseenMutationKey() {
  return ['v1', '/v1/messages/{message_id}/unseen', 'DELETE'] as const
}

export function getDeleteV1MessagesMessageIdUnseenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unseen']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unseen']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MessagesMessageIdUnseenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages(toValue(params)).unseen.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MessagesMessageIdUnseen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unseen']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unseen']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['unseen']['delete']>[1]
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
  const mutationDefaults = getDeleteV1MessagesMessageIdUnseenMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObjectsCollectionObjectIdSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/subscriptions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ObjectsCollectionObjectIdSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1ObjectsCollectionObjectIdSubscriptionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ObjectsCollectionObjectIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ObjectsCollectionObjectIdSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ObjectsCollectionObjectIdSubscriptionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .objects(toValue(params))(toValue(params2))
          .subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ObjectsCollectionObjectIdSubscriptionsMutationKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/subscriptions', 'POST'] as const
}

export function getPostV1ObjectsCollectionObjectIdSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectsCollectionObjectIdSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObjectsCollectionObjectIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['post']
            >[1]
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
  const mutationDefaults = getPostV1ObjectsCollectionObjectIdSubscriptionsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ObjectsCollectionObjectIdSubscriptionsMutationKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/subscriptions', 'DELETE'] as const
}

export function getDeleteV1ObjectsCollectionObjectIdSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectsCollectionObjectIdSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .subscriptions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ObjectsCollectionObjectIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.objects>>['subscriptions']['delete']
            >[1]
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
  const mutationDefaults = getDeleteV1ObjectsCollectionObjectIdSubscriptionsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyMutationKey() {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}/workflows/{key}',
    'PUT',
  ] as const
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['workflows']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['workflows']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences(toValue(params3))
        .workflows(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['workflows']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
  const mutationDefaults =
    getPutV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1MessagesMessageIdReadMutationKey() {
  return ['v1', '/v1/messages/{message_id}/read', 'PUT'] as const
}

export function getPutV1MessagesMessageIdReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MessagesMessageIdReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages(toValue(params)).read.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MessagesMessageIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['read']['put']>[1]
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
  const mutationDefaults = getPutV1MessagesMessageIdReadMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MessagesMessageIdReadMutationKey() {
  return ['v1', '/v1/messages/{message_id}/read', 'DELETE'] as const
}

export function getDeleteV1MessagesMessageIdReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MessagesMessageIdReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages(toValue(params)).read.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MessagesMessageIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['read']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['read']['delete']>[1]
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
  const mutationDefaults = getDeleteV1MessagesMessageIdReadMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersUserIdPreferenceCenterConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
) {
  return ['v1', '/v1/users/{user_id}/preference_center/config', toValue(params)] as const
}

export function getV1UsersUserIdPreferenceCenterConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdPreferenceCenterConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preference_center.config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdPreferenceCenterConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.users>['preference_center']['config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdPreferenceCenterConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.users>['preference_center']['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdPreferenceCenterConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .preference_center.config.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UsersUserIdChannelDataChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0]>,
) {
  return [
    'v1',
    '/v1/users/{user_id}/channel_data/{channel_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1UsersUserIdChannelDataChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdChannelDataChannelIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .channel_data(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdChannelDataChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdChannelDataChannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdChannelDataChannelIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .channel_data(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdChannelDataChannelIdMutationKey() {
  return ['v1', '/v1/users/{user_id}/channel_data/{channel_id}', 'PUT'] as const
}

export function getPutV1UsersUserIdChannelDataChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdChannelDataChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .channel_data(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1UsersUserIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdChannelDataChannelIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1UsersUserIdChannelDataChannelIdMutationKey() {
  return ['v1', '/v1/users/{user_id}/channel_data/{channel_id}', 'DELETE'] as const
}

export function getDeleteV1UsersUserIdChannelDataChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersUserIdChannelDataChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .channel_data(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersUserIdChannelDataChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['channel_data']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['channel_data']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteV1UsersUserIdChannelDataChannelIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdPreferencesIdWorkflowsKeyMutationKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}/workflows/{key}', 'PUT'] as const
}

export function getPutV1UsersUserIdPreferencesIdWorkflowsKeyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdPreferencesIdWorkflowsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences(toValue(params2))
        .workflows(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['workflows']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPutV1UsersUserIdPreferencesIdWorkflowsKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SchedulesQueryKey(options: Parameters<typeof client.v1.schedules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/schedules', keyArgs] as const
}

export function getV1SchedulesQueryOptions(options: Parameters<typeof client.v1.schedules.get>[0]) {
  return {
    queryKey: getV1SchedulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Schedules<
  TData = Extract<Awaited<ReturnType<typeof client.v1.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.schedules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.schedules.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SchedulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.schedules.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1SchedulesMutationKey() {
  return ['v1', '/v1/schedules', 'PUT'] as const
}

export function getPutV1SchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.schedules.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.schedules.put>[0]
      options?: Parameters<typeof client.v1.schedules.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.schedules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.schedules.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.schedules.put>[0]
            options?: Parameters<typeof client.v1.schedules.put>[1]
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
  const mutationDefaults = getPutV1SchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SchedulesMutationKey() {
  return ['v1', '/v1/schedules', 'POST'] as const
}

export function getPostV1SchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.schedules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.schedules.post>[0]
      options?: Parameters<typeof client.v1.schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.schedules.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.schedules.post>[0]
            options?: Parameters<typeof client.v1.schedules.post>[1]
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
  const mutationDefaults = getPostV1SchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SchedulesMutationKey() {
  return ['v1', '/v1/schedules', 'DELETE'] as const
}

export function getDeleteV1SchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.schedules.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.schedules.delete>[0]
      options?: Parameters<typeof client.v1.schedules.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.schedules.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.schedules.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.schedules.delete>[0]
            options?: Parameters<typeof client.v1.schedules.delete>[1]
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
  const mutationDefaults = getDeleteV1SchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObjectsCollectionObjectIdPreferencesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
) {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/preferences/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1ObjectsCollectionObjectIdPreferencesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ObjectsCollectionObjectIdPreferencesIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ObjectsCollectionObjectIdPreferencesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ObjectsCollectionObjectIdPreferencesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ObjectsCollectionObjectIdPreferencesIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .objects(toValue(params))(toValue(params2))
          .preferences(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdMutationKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/preferences/{id}', 'PUT'] as const
}

export function getPutV1ObjectsCollectionObjectIdPreferencesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectsCollectionObjectIdPreferencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ObjectsCollectionObjectIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['put']
            >[1]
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
  const mutationDefaults = getPutV1ObjectsCollectionObjectIdPreferencesIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ObjectsCollectionObjectIdPreferencesIdMutationKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/preferences/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectsCollectionObjectIdPreferencesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectsCollectionObjectIdPreferencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .preferences(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.objects>>['preferences']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['preferences']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteV1ObjectsCollectionObjectIdPreferencesIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdGuidesMessagesMessageIdSeenMutationKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/{message_id}/seen', 'PUT'] as const
}

export function getPutV1UsersUserIdGuidesMessagesMessageIdSeenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.users>['guides']['messages']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdGuidesMessagesMessageIdSeenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .guides.messages(toValue(params2))
        .seen.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.users>['guides']['messages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['seen']['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdGuidesMessagesMessageIdSeenMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ObjectsCollectionBulkSetMutationKey() {
  return ['v1', '/v1/objects/{collection}/bulk/set', 'POST'] as const
}

export function getPostV1ObjectsCollectionBulkSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectsCollectionBulkSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.objects(toValue(params)).bulk.set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObjectsCollectionBulkSet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.objects>['bulk']['set']['post']>[1]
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
  const mutationDefaults = getPostV1ObjectsCollectionBulkSetMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1IntegrationsHightouchEmbeddedDestinationMutationKey() {
  return ['v1', '/v1/integrations/hightouch/embedded-destination', 'POST'] as const
}

export function getPostV1IntegrationsHightouchEmbeddedDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.integrations.hightouch)['embedded-destination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.integrations.hightouch)['embedded-destination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.integrations.hightouch)['embedded-destination']['post']>[0]
      options?: Parameters<
        (typeof client.v1.integrations.hightouch)['embedded-destination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1IntegrationsHightouchEmbeddedDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.integrations.hightouch['embedded-destination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1IntegrationsHightouchEmbeddedDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.integrations.hightouch)['embedded-destination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v1.integrations.hightouch)['embedded-destination']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v1.integrations.hightouch)['embedded-destination']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.integrations.hightouch)['embedded-destination']['post']
            >[1]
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
  const mutationDefaults = getPostV1IntegrationsHightouchEmbeddedDestinationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1MessagesBatchUnseenMutationKey() {
  return ['v1', '/v1/messages/batch/unseen', 'POST'] as const
}

export function getPostV1MessagesBatchUnseenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.unseen.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.unseen.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.messages.batch.unseen.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.unseen.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MessagesBatchUnseenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages.batch.unseen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MessagesBatchUnseen<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.unseen.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.messages.batch.unseen.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.messages.batch.unseen.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.unseen.post>[1]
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
  const mutationDefaults = getPostV1MessagesBatchUnseenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObjectsCollectionIdSchedulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/objects/{collection}/{id}/schedules',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ObjectsCollectionIdSchedulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ObjectsCollectionIdSchedulesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ObjectsCollectionIdSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ObjectsCollectionIdSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ObjectsCollectionIdSchedulesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .objects(toValue(params))(toValue(params2))
          .schedules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1SchedulesBulkCreateMutationKey() {
  return ['v1', '/v1/schedules/bulk/create', 'POST'] as const
}

export function getPostV1SchedulesBulkCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.bulk.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.schedules.bulk.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.schedules.bulk.create.post>[0]
      options?: Parameters<typeof client.v1.schedules.bulk.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SchedulesBulkCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.schedules.bulk.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SchedulesBulkCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schedules.bulk.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.schedules.bulk.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.schedules.bulk.create.post>[0]
            options?: Parameters<typeof client.v1.schedules.bulk.create.post>[1]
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
  const mutationDefaults = getPostV1SchedulesBulkCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObjectsCollectionObjectIdChannelDataChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0]
  >,
) {
  return [
    'v1',
    '/v1/objects/{collection}/{object_id}/channel_data/{channel_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1ObjectsCollectionObjectIdChannelDataChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ObjectsCollectionObjectIdChannelDataChannelIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .channel_data(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ObjectsCollectionObjectIdChannelDataChannelId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ObjectsCollectionObjectIdChannelDataChannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ObjectsCollectionObjectIdChannelDataChannelIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .objects(toValue(params))(toValue(params2))
          .channel_data(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ObjectsCollectionObjectIdChannelDataChannelIdMutationKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/channel_data/{channel_id}', 'PUT'] as const
}

export function getPutV1ObjectsCollectionObjectIdChannelDataChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectsCollectionObjectIdChannelDataChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .channel_data(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['put']
            >[1]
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
  const mutationDefaults = getPutV1ObjectsCollectionObjectIdChannelDataChannelIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ObjectsCollectionObjectIdChannelDataChannelIdMutationKey() {
  return ['v1', '/v1/objects/{collection}/{object_id}/channel_data/{channel_id}', 'DELETE'] as const
}

export function getDeleteV1ObjectsCollectionObjectIdChannelDataChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectsCollectionObjectIdChannelDataChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))(toValue(params2))
        .channel_data(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.objects>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.objects>>['channel_data']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteV1ObjectsCollectionObjectIdChannelDataChannelIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1MessagesBatchUnreadMutationKey() {
  return ['v1', '/v1/messages/batch/unread', 'POST'] as const
}

export function getPostV1MessagesBatchUnreadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.unread.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.unread.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.messages.batch.unread.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.unread.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MessagesBatchUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages.batch.unread.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MessagesBatchUnread<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.unread.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.messages.batch.unread.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.messages.batch.unread.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.unread.post>[1]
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
  const mutationDefaults = getPostV1MessagesBatchUnreadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProvidersSlackChannelIdChannelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.providers.slack>[0]>,
  options: Parameters<ReturnType<typeof client.v1.providers.slack>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/providers/slack/{channel_id}/channels', toValue(params), keyArgs] as const
}

export function getV1ProvidersSlackChannelIdChannelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.providers.slack>[0]>,
  options: Parameters<ReturnType<typeof client.v1.providers.slack>['channels']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProvidersSlackChannelIdChannelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.providers
        .slack(toValue(params))
        .channels.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProvidersSlackChannelIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.providers.slack>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.providers.slack>['channels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProvidersSlackChannelIdChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.providers.slack>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProvidersSlackChannelIdChannelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.providers
          .slack(toValue(params))
          .channels.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkflowRecipientRunsQueryKey(
  options?: Parameters<typeof client.v1.workflow_recipient_runs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflow_recipient_runs', keyArgs] as const
}

export function getV1WorkflowRecipientRunsQueryOptions(
  options?: Parameters<typeof client.v1.workflow_recipient_runs.get>[0],
) {
  return {
    queryKey: getV1WorkflowRecipientRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.workflow_recipient_runs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1WorkflowRecipientRuns<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.workflow_recipient_runs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkflowRecipientRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflow_recipient_runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WorkflowRecipientRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.workflow_recipient_runs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1MessagesBatchSeenMutationKey() {
  return ['v1', '/v1/messages/batch/seen', 'POST'] as const
}

export function getPostV1MessagesBatchSeenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.seen.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.seen.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.messages.batch.seen.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.seen.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MessagesBatchSeenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages.batch.seen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MessagesBatchSeen<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.seen.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.messages.batch.seen.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.messages.batch.seen.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.seen.post>[1]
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
  const mutationDefaults = getPostV1MessagesBatchSeenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UsersBulkPreferencesMutationKey() {
  return ['v1', '/v1/users/bulk/preferences', 'POST'] as const
}

export function getPostV1UsersBulkPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.users.bulk.preferences.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.bulk.preferences.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.users.bulk.preferences.post>[0]
      options?: Parameters<typeof client.v1.users.bulk.preferences.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersBulkPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users.bulk.preferences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UsersBulkPreferences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.users.bulk.preferences.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.users.bulk.preferences.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.users.bulk.preferences.post>[0]
            options?: Parameters<typeof client.v1.users.bulk.preferences.post>[1]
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
  const mutationDefaults = getPostV1UsersBulkPreferencesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1MessagesBatchReadMutationKey() {
  return ['v1', '/v1/messages/batch/read', 'POST'] as const
}

export function getPostV1MessagesBatchReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.messages.batch.read.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.messages.batch.read.post>[0]
      options?: Parameters<typeof client.v1.messages.batch.read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MessagesBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.messages.batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MessagesBatchRead<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.messages.batch.read.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.messages.batch.read.post>[0]
            options?: Parameters<typeof client.v1.messages.batch.read.post>[1]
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
  const mutationDefaults = getPostV1MessagesBatchReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MessagesBatchContentQueryKey(
  options: Parameters<typeof client.v1.messages.batch.content.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages/batch/content', keyArgs] as const
}

export function getV1MessagesBatchContentQueryOptions(
  options: Parameters<typeof client.v1.messages.batch.content.get>[0],
) {
  return {
    queryKey: getV1MessagesBatchContentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.messages.batch.content.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1MessagesBatchContent<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.messages.batch.content.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MessagesBatchContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.messages.batch.content.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MessagesBatchContentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.messages.batch.content.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1MessagesMessageIdDeliveryLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/messages/{message_id}/delivery_logs', toValue(params), keyArgs] as const
}

export function getV1MessagesMessageIdDeliveryLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MessagesMessageIdDeliveryLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .messages(toValue(params))
        .delivery_logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MessagesMessageIdDeliveryLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MessagesMessageIdDeliveryLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.messages>['delivery_logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MessagesMessageIdDeliveryLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .messages(toValue(params))
          .delivery_logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdGuidesMessagesMessageIdInteractedMutationKey() {
  return ['v1', '/v1/users/{user_id}/guides/messages/{message_id}/interacted', 'PUT'] as const
}

export function getPutV1UsersUserIdGuidesMessagesMessageIdInteractedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['interacted']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.users>['guides']['messages']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['interacted']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['interacted']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['guides']['messages']>['interacted']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdGuidesMessagesMessageIdInteractedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .guides.messages(toValue(params2))
        .interacted.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.users>['guides']['messages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
  const mutationDefaults = getPutV1UsersUserIdGuidesMessagesMessageIdInteractedMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MessagesMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
) {
  return ['v1', '/v1/messages/{message_id}', toValue(params)] as const
}

export function getV1MessagesMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MessagesMessageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MessagesMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MessagesMessageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ChannelsChannelIdMessagesBulkActionMutationKey() {
  return ['v1', '/v1/channels/{channel_id}/messages/bulk/{action}', 'POST'] as const
}

export function getPostV1ChannelsChannelIdMessagesBulkActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channels>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.channels>['messages']['bulk']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ChannelsChannelIdMessagesBulkActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .channels(toValue(params))
        .messages.bulk(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ChannelsChannelIdMessagesBulkAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channels>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.channels>['messages']['bulk']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.channels>['messages']['bulk']>['post']
            >[1]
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
  const mutationDefaults = getPostV1ChannelsChannelIdMessagesBulkActionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MessagesMessageIdUnarchivedMutationKey() {
  return ['v1', '/v1/messages/{message_id}/unarchived', 'DELETE'] as const
}

export function getDeleteV1MessagesMessageIdUnarchivedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unarchived']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unarchived']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MessagesMessageIdUnarchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .messages(toValue(params))
        .unarchived.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MessagesMessageIdUnarchived<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unarchived']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.messages>['unarchived']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.messages>['unarchived']['delete']>[1]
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
  const mutationDefaults = getDeleteV1MessagesMessageIdUnarchivedMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BulkOperationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bulk_operations>[0]>,
) {
  return ['v1', '/v1/bulk_operations/{id}', toValue(params)] as const
}

export function getV1BulkOperationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bulk_operations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bulk_operations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BulkOperationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .bulk_operations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BulkOperationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bulk_operations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bulk_operations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BulkOperationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bulk_operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BulkOperationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .bulk_operations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UsersUserIdPreferencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
) {
  return ['v1', '/v1/users/{user_id}/preferences', toValue(params)] as const
}

export function getV1UsersUserIdPreferencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['preferences']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdPreferencesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdPreferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['preferences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdPreferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['preferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdPreferencesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .preferences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UsersUserIdPreferencesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/users/{user_id}/preferences/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1UsersUserIdPreferencesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdPreferencesIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserIdPreferencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdPreferencesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1UsersUserIdPreferencesIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .preferences(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1UsersUserIdPreferencesIdMutationKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}', 'PUT'] as const
}

export function getPutV1UsersUserIdPreferencesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUserIdPreferencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1UsersUserIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['put']
            >[1]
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
  const mutationDefaults = getPutV1UsersUserIdPreferencesIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1UsersUserIdPreferencesIdMutationKey() {
  return ['v1', '/v1/users/{user_id}/preferences/{id}', 'DELETE'] as const
}

export function getDeleteV1UsersUserIdPreferencesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersUserIdPreferencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preferences(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersUserIdPreferencesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.users>['preferences']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.users>['preferences']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteV1UsersUserIdPreferencesIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ObjectsCollectionBulkSubscriptionsAddMutationKey() {
  return ['v1', '/v1/objects/{collection}/bulk/subscriptions/add', 'POST'] as const
}

export function getPostV1ObjectsCollectionBulkSubscriptionsAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectsCollectionBulkSubscriptionsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .objects(toValue(params))
        .bulk.subscriptions.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObjectsCollectionBulkSubscriptionsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.objects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.objects>['bulk']['subscriptions']['add']['post']
            >[1]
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
  const mutationDefaults = getPostV1ObjectsCollectionBulkSubscriptionsAddMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UsersUserIdPreferenceCenterSignedUrlMutationKey() {
  return ['v1', '/v1/users/{user_id}/preference_center/signed_url', 'POST'] as const
}

export function getPostV1UsersUserIdPreferenceCenterSignedUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersUserIdPreferenceCenterSignedUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .preference_center.signed_url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UsersUserIdPreferenceCenterSignedUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['preference_center']['signed_url']['post']
            >[1]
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
  const mutationDefaults = getPostV1UsersUserIdPreferenceCenterSignedUrlMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
