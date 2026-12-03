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

export function getActionAddPermissionKey() {
  return ['#Action=AddPermission'] as const
}

export function getActionCancelMessageMoveTaskKey() {
  return ['#Action=CancelMessageMoveTask'] as const
}

export function getActionChangeMessageVisibilityKey() {
  return ['#Action=ChangeMessageVisibility'] as const
}

export function getActionChangeMessageVisibilityBatchKey() {
  return ['#Action=ChangeMessageVisibilityBatch'] as const
}

export function getActionCreateQueueKey() {
  return ['#Action=CreateQueue'] as const
}

export function getActionDeleteMessageKey() {
  return ['#Action=DeleteMessage'] as const
}

export function getActionDeleteMessageBatchKey() {
  return ['#Action=DeleteMessageBatch'] as const
}

export function getActionDeleteQueueKey() {
  return ['#Action=DeleteQueue'] as const
}

export function getActionGetQueueAttributesKey() {
  return ['#Action=GetQueueAttributes'] as const
}

export function getActionGetQueueUrlKey() {
  return ['#Action=GetQueueUrl'] as const
}

export function getActionListDeadLetterSourceQueuesKey() {
  return ['#Action=ListDeadLetterSourceQueues'] as const
}

export function getActionListMessageMoveTasksKey() {
  return ['#Action=ListMessageMoveTasks'] as const
}

export function getActionListQueueTagsKey() {
  return ['#Action=ListQueueTags'] as const
}

export function getActionListQueuesKey() {
  return ['#Action=ListQueues'] as const
}

export function getActionPurgeQueueKey() {
  return ['#Action=PurgeQueue'] as const
}

export function getActionReceiveMessageKey() {
  return ['#Action=ReceiveMessage'] as const
}

export function getActionRemovePermissionKey() {
  return ['#Action=RemovePermission'] as const
}

export function getActionSendMessageKey() {
  return ['#Action=SendMessage'] as const
}

export function getActionSendMessageBatchKey() {
  return ['#Action=SendMessageBatch'] as const
}

export function getActionSetQueueAttributesKey() {
  return ['#Action=SetQueueAttributes'] as const
}

export function getActionStartMessageMoveTaskKey() {
  return ['#Action=StartMessageMoveTask'] as const
}

export function getActionTagQueueKey() {
  return ['#Action=TagQueue'] as const
}

export function getActionUntagQueueKey() {
  return ['#Action=UntagQueue'] as const
}

export function getAccountNumberKey() {
  return ['{AccountNumber}'] as const
}

export function getAccountNumberQueueNameActionAddPermissionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=AddPermission',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionAddPermissionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionAddPermissionQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=AddPermission'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionAddPermission<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionAddPermissionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionAddPermissionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=AddPermission'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionAddPermissionMutationKey() {
  return ['#Action=AddPermission', '/#Action=AddPermission', 'POST'] as const
}

export function getPostActionAddPermissionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddPermission']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddPermission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddPermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddPermission'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddPermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=AddPermission']['post']>[0]
            options: Parameters<(typeof client)['#Action=AddPermission']['post']>[1]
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
  const mutationDefaults = getPostActionAddPermissionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCancelMessageMoveTaskQueryKey(
  options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CancelMessageMoveTask', '/#Action=CancelMessageMoveTask', keyArgs] as const
}

export function getActionCancelMessageMoveTaskQueryOptions(
  options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['get']>[0],
) {
  return {
    queryKey: getActionCancelMessageMoveTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CancelMessageMoveTask'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCancelMessageMoveTask<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCancelMessageMoveTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCancelMessageMoveTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CancelMessageMoveTask'].get({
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

export function getPostActionCancelMessageMoveTaskMutationKey() {
  return ['#Action=CancelMessageMoveTask', '/#Action=CancelMessageMoveTask', 'POST'] as const
}

export function getPostActionCancelMessageMoveTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[0]
      options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCancelMessageMoveTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CancelMessageMoveTask'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCancelMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[0]
            options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[1]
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
  const mutationDefaults = getPostActionCancelMessageMoveTaskMutationOptions<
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

export function getAccountNumberQueueNameActionChangeMessageVisibilityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ChangeMessageVisibility',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionChangeMessageVisibilityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionChangeMessageVisibilityQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=ChangeMessageVisibility'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionChangeMessageVisibility<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionChangeMessageVisibilityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionChangeMessageVisibilityQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=ChangeMessageVisibility'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionChangeMessageVisibilityMutationKey() {
  return ['#Action=ChangeMessageVisibility', '/#Action=ChangeMessageVisibility', 'POST'] as const
}

export function getPostActionChangeMessageVisibilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibility']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibility']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[0]
      options: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionChangeMessageVisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ChangeMessageVisibility'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionChangeMessageVisibility<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibility']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibility']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[0]
            options: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[1]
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
  const mutationDefaults = getPostActionChangeMessageVisibilityMutationOptions<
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

export function getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ChangeMessageVisibilityBatch',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=ChangeMessageVisibilityBatch'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionChangeMessageVisibilityBatch<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=ChangeMessageVisibilityBatch'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionChangeMessageVisibilityBatchMutationKey() {
  return [
    '#Action=ChangeMessageVisibilityBatch',
    '/#Action=ChangeMessageVisibilityBatch',
    'POST',
  ] as const
}

export function getPostActionChangeMessageVisibilityBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[0]
      options: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionChangeMessageVisibilityBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ChangeMessageVisibilityBatch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionChangeMessageVisibilityBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[0]
            options: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[1]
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
  const mutationDefaults = getPostActionChangeMessageVisibilityBatchMutationOptions<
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

export function getActionCreateQueueQueryKey(
  options: Parameters<(typeof client)['#Action=CreateQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateQueue', '/#Action=CreateQueue', keyArgs] as const
}

export function getActionCreateQueueQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateQueue']['get']>[0],
) {
  return {
    queryKey: getActionCreateQueueQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateQueue'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateQueue<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateQueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateQueue']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateQueueQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateQueue'].get({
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

export function getPostActionCreateQueueMutationKey() {
  return ['#Action=CreateQueue', '/#Action=CreateQueue', 'POST'] as const
}

export function getPostActionCreateQueueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateQueue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateQueue'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateQueue']['post']>[1]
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
  const mutationDefaults = getPostActionCreateQueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionDeleteMessageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=DeleteMessage',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionDeleteMessageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionDeleteMessageQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=DeleteMessage'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionDeleteMessage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionDeleteMessageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionDeleteMessageQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=DeleteMessage'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionDeleteMessageMutationKey() {
  return ['#Action=DeleteMessage', '/#Action=DeleteMessage', 'POST'] as const
}

export function getPostActionDeleteMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionDeleteMessageBatchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=DeleteMessageBatch',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionDeleteMessageBatchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionDeleteMessageBatchQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=DeleteMessageBatch'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionDeleteMessageBatch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionDeleteMessageBatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionDeleteMessageBatchQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=DeleteMessageBatch'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionDeleteMessageBatchMutationKey() {
  return ['#Action=DeleteMessageBatch', '/#Action=DeleteMessageBatch', 'POST'] as const
}

export function getPostActionDeleteMessageBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMessageBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteMessageBatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteMessageBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteMessageBatch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteMessageBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMessageBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteMessageBatch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteMessageBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionDeleteQueueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=DeleteQueue',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionDeleteQueueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionDeleteQueueQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=DeleteQueue'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionDeleteQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionDeleteQueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionDeleteQueueQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=DeleteQueue'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionDeleteQueueMutationKey() {
  return ['#Action=DeleteQueue', '/#Action=DeleteQueue', 'POST'] as const
}

export function getPostActionDeleteQueueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteQueue'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteQueue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteQueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionGetQueueAttributesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=GetQueueAttributes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionGetQueueAttributesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionGetQueueAttributesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=GetQueueAttributes'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionGetQueueAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionGetQueueAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionGetQueueAttributesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=GetQueueAttributes'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionGetQueueAttributesMutationKey() {
  return ['#Action=GetQueueAttributes', '/#Action=GetQueueAttributes', 'POST'] as const
}

export function getPostActionGetQueueAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetQueueAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetQueueAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetQueueAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetQueueAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetQueueAttributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[1]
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
  const mutationDefaults = getPostActionGetQueueAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetQueueUrlQueryKey(
  options: Parameters<(typeof client)['#Action=GetQueueUrl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetQueueUrl', '/#Action=GetQueueUrl', keyArgs] as const
}

export function getActionGetQueueUrlQueryOptions(
  options: Parameters<(typeof client)['#Action=GetQueueUrl']['get']>[0],
) {
  return {
    queryKey: getActionGetQueueUrlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetQueueUrl'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionGetQueueUrl<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetQueueUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetQueueUrl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetQueueUrlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetQueueUrl'].get({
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

export function getPostActionGetQueueUrlMutationKey() {
  return ['#Action=GetQueueUrl', '/#Action=GetQueueUrl', 'POST'] as const
}

export function getPostActionGetQueueUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetQueueUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetQueueUrl'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetQueueUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[1]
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
  const mutationDefaults = getPostActionGetQueueUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ListDeadLetterSourceQueues',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=ListDeadLetterSourceQueues'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionListDeadLetterSourceQueues<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=ListDeadLetterSourceQueues'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionListDeadLetterSourceQueuesMutationKey() {
  return [
    '#Action=ListDeadLetterSourceQueues',
    '/#Action=ListDeadLetterSourceQueues',
    'POST',
  ] as const
}

export function getPostActionListDeadLetterSourceQueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListDeadLetterSourceQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListDeadLetterSourceQueues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListDeadLetterSourceQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[1]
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
  const mutationDefaults = getPostActionListDeadLetterSourceQueuesMutationOptions<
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

export function getActionListMessageMoveTasksQueryKey(
  options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListMessageMoveTasks', '/#Action=ListMessageMoveTasks', keyArgs] as const
}

export function getActionListMessageMoveTasksQueryOptions(
  options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['get']>[0],
) {
  return {
    queryKey: getActionListMessageMoveTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListMessageMoveTasks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionListMessageMoveTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListMessageMoveTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListMessageMoveTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListMessageMoveTasks'].get({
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

export function getPostActionListMessageMoveTasksMutationKey() {
  return ['#Action=ListMessageMoveTasks', '/#Action=ListMessageMoveTasks', 'POST'] as const
}

export function getPostActionListMessageMoveTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListMessageMoveTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListMessageMoveTasks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListMessageMoveTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[1]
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
  const mutationDefaults = getPostActionListMessageMoveTasksMutationOptions<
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

export function getAccountNumberQueueNameActionListQueueTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ListQueueTags',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionListQueueTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionListQueueTagsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=ListQueueTags'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionListQueueTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionListQueueTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionListQueueTagsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=ListQueueTags'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionListQueueTagsMutationKey() {
  return ['#Action=ListQueueTags', '/#Action=ListQueueTags', 'POST'] as const
}

export function getPostActionListQueueTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueueTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListQueueTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListQueueTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListQueueTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListQueueTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueueTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListQueueTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[1]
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
  const mutationDefaults = getPostActionListQueueTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListQueuesQueryKey(
  options: Parameters<(typeof client)['#Action=ListQueues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListQueues', '/#Action=ListQueues', keyArgs] as const
}

export function getActionListQueuesQueryOptions(
  options: Parameters<(typeof client)['#Action=ListQueues']['get']>[0],
) {
  return {
    queryKey: getActionListQueuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListQueues'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionListQueues<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListQueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListQueues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListQueuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListQueues'].get({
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

export function getPostActionListQueuesMutationKey() {
  return ['#Action=ListQueues', '/#Action=ListQueues', 'POST'] as const
}

export function getPostActionListQueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListQueues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListQueues']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListQueues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListQueues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListQueues']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListQueues']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListQueues']['post']>[1]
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
  const mutationDefaults = getPostActionListQueuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionPurgeQueueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=PurgeQueue',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionPurgeQueueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionPurgeQueueQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=PurgeQueue'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionPurgeQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionPurgeQueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionPurgeQueueQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=PurgeQueue'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionPurgeQueueMutationKey() {
  return ['#Action=PurgeQueue', '/#Action=PurgeQueue', 'POST'] as const
}

export function getPostActionPurgeQueueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurgeQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurgeQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPurgeQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PurgeQueue'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPurgeQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurgeQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PurgeQueue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[1]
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
  const mutationDefaults = getPostActionPurgeQueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionReceiveMessageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ReceiveMessage',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionReceiveMessageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionReceiveMessageQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=ReceiveMessage'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionReceiveMessage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionReceiveMessageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionReceiveMessageQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=ReceiveMessage'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionReceiveMessageMutationKey() {
  return ['#Action=ReceiveMessage', '/#Action=ReceiveMessage', 'POST'] as const
}

export function getPostActionReceiveMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReceiveMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ReceiveMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[0]
      options: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionReceiveMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ReceiveMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionReceiveMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReceiveMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ReceiveMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[0]
            options: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[1]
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
  const mutationDefaults = getPostActionReceiveMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionRemovePermissionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=RemovePermission',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionRemovePermissionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionRemovePermissionQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=RemovePermission'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionRemovePermission<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionRemovePermissionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionRemovePermissionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=RemovePermission'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionRemovePermissionMutationKey() {
  return ['#Action=RemovePermission', '/#Action=RemovePermission', 'POST'] as const
}

export function getPostActionRemovePermissionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemovePermission']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemovePermission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemovePermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemovePermission'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemovePermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RemovePermission']['post']>[0]
            options: Parameters<(typeof client)['#Action=RemovePermission']['post']>[1]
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
  const mutationDefaults = getPostActionRemovePermissionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionSendMessageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=SendMessage',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionSendMessageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionSendMessageQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=SendMessage'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionSendMessage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionSendMessageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionSendMessageQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=SendMessage'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionSendMessageMutationKey() {
  return ['#Action=SendMessage', '/#Action=SendMessage', 'POST'] as const
}

export function getPostActionSendMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SendMessage']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSendMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SendMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSendMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SendMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SendMessage']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendMessage']['post']>[1]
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
  const mutationDefaults = getPostActionSendMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionSendMessageBatchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=SendMessageBatch',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionSendMessageBatchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionSendMessageBatchQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=SendMessageBatch'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionSendMessageBatch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionSendMessageBatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionSendMessageBatchQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=SendMessageBatch'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionSendMessageBatchMutationKey() {
  return ['#Action=SendMessageBatch', '/#Action=SendMessageBatch', 'POST'] as const
}

export function getPostActionSendMessageBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendMessageBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendMessageBatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSendMessageBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SendMessageBatch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSendMessageBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendMessageBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SendMessageBatch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[1]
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
  const mutationDefaults = getPostActionSendMessageBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionSetQueueAttributesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=SetQueueAttributes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionSetQueueAttributesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionSetQueueAttributesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=SetQueueAttributes'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionSetQueueAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionSetQueueAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionSetQueueAttributesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=SetQueueAttributes'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionSetQueueAttributesMutationKey() {
  return ['#Action=SetQueueAttributes', '/#Action=SetQueueAttributes', 'POST'] as const
}

export function getPostActionSetQueueAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetQueueAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetQueueAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetQueueAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetQueueAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetQueueAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetQueueAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetQueueAttributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[1]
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
  const mutationDefaults = getPostActionSetQueueAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionStartMessageMoveTaskQueryKey(
  options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartMessageMoveTask', '/#Action=StartMessageMoveTask', keyArgs] as const
}

export function getActionStartMessageMoveTaskQueryOptions(
  options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['get']>[0],
) {
  return {
    queryKey: getActionStartMessageMoveTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=StartMessageMoveTask'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionStartMessageMoveTask<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStartMessageMoveTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStartMessageMoveTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=StartMessageMoveTask'].get({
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

export function getPostActionStartMessageMoveTaskMutationKey() {
  return ['#Action=StartMessageMoveTask', '/#Action=StartMessageMoveTask', 'POST'] as const
}

export function getPostActionStartMessageMoveTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[0]
      options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStartMessageMoveTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StartMessageMoveTask'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStartMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[0]
            options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[1]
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
  const mutationDefaults = getPostActionStartMessageMoveTaskMutationOptions<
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

export function getAccountNumberQueueNameActionTagQueueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=TagQueue',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionTagQueueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionTagQueueQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=TagQueue'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionTagQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionTagQueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionTagQueueQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=TagQueue'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionTagQueueMutationKey() {
  return ['#Action=TagQueue', '/#Action=TagQueue', 'POST'] as const
}

export function getPostActionTagQueueMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagQueue']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagQueue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagQueue'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagQueue<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagQueue']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagQueue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=TagQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=TagQueue']['post']>[1]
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
  const mutationDefaults = getPostActionTagQueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumberQueueNameActionUntagQueueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=UntagQueue',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionUntagQueueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAccountNumberQueueNameActionUntagQueueQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))[
        '#Action=UntagQueue'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumberQueueNameActionUntagQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountNumberQueueNameActionUntagQueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountNumberQueueNameActionUntagQueueQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          '#Action=UntagQueue'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionUntagQueueMutationKey() {
  return ['#Action=UntagQueue', '/#Action=UntagQueue', 'POST'] as const
}

export function getPostActionUntagQueueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagQueue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagQueue'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagQueue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=UntagQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=UntagQueue']['post']>[1]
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
  const mutationDefaults = getPostActionUntagQueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
