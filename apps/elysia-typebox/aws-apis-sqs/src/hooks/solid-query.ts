import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=AddPermission',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionAddPermissionQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionAddPermissionQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionAddPermissionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=AddPermission'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionAddPermission<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionAddPermissionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionAddPermissionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionAddPermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionAddPermissionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionCancelMessageMoveTaskQueryKey(
  options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CancelMessageMoveTask', '/#Action=CancelMessageMoveTask', keyArgs] as const
}

export function getActionCancelMessageMoveTaskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCancelMessageMoveTaskQueryKey>
  >({
    queryKey: getActionCancelMessageMoveTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CancelMessageMoveTask'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCancelMessageMoveTask<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCancelMessageMoveTaskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCancelMessageMoveTaskQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionCancelMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCancelMessageMoveTaskMutationOptions<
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

export function getAccountNumberQueueNameActionChangeMessageVisibilityQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ChangeMessageVisibility',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionChangeMessageVisibilityQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionChangeMessageVisibilityQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionChangeMessageVisibilityQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=ChangeMessageVisibility'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionChangeMessageVisibility<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAccountNumberQueueNameActionChangeMessageVisibilityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionChangeMessageVisibilityQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionChangeMessageVisibility<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibility']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionChangeMessageVisibilityMutationOptions<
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

export function getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ChangeMessageVisibilityBatch',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)[
        '#Action=ChangeMessageVisibilityBatch'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionChangeMessageVisibilityBatch<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionChangeMessageVisibilityBatchQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionChangeMessageVisibilityBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionChangeMessageVisibilityBatchMutationOptions<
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

export function getActionCreateQueueQueryKey(
  options: Parameters<(typeof client)['#Action=CreateQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateQueue', '/#Action=CreateQueue', keyArgs] as const
}

export function getActionCreateQueueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateQueue']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateQueueQueryKey>
  >({
    queryKey: getActionCreateQueueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateQueue'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateQueue<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateQueueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateQueue']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateQueueQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionCreateQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateQueueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionDeleteMessageQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=DeleteMessage',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionDeleteMessageQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionDeleteMessageQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionDeleteMessageQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=DeleteMessage'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionDeleteMessage<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionDeleteMessageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionDeleteMessageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDeleteMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionDeleteMessageBatchQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=DeleteMessageBatch',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionDeleteMessageBatchQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionDeleteMessageBatchQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionDeleteMessageBatchQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=DeleteMessageBatch'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionDeleteMessageBatch<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionDeleteMessageBatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionDeleteMessageBatchQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDeleteMessageBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMessageBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteMessageBatchMutationOptions<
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

export function getAccountNumberQueueNameActionDeleteQueueQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=DeleteQueue',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionDeleteQueueQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionDeleteQueueQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionDeleteQueueQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=DeleteQueue'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionDeleteQueue<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionDeleteQueueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionDeleteQueueQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDeleteQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteQueueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionGetQueueAttributesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=GetQueueAttributes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionGetQueueAttributesQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionGetQueueAttributesQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionGetQueueAttributesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=GetQueueAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionGetQueueAttributes<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionGetQueueAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionGetQueueAttributesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionGetQueueAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetQueueAttributesMutationOptions<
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

export function getActionGetQueueUrlQueryKey(
  options: Parameters<(typeof client)['#Action=GetQueueUrl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetQueueUrl', '/#Action=GetQueueUrl', keyArgs] as const
}

export function getActionGetQueueUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetQueueUrl']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetQueueUrlQueryKey>
  >({
    queryKey: getActionGetQueueUrlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetQueueUrl'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetQueueUrl<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetQueueUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetQueueUrl']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetQueueUrlQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionGetQueueUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetQueueUrlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ListDeadLetterSourceQueues',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)[
        '#Action=ListDeadLetterSourceQueues'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionListDeadLetterSourceQueues<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionListDeadLetterSourceQueuesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionListDeadLetterSourceQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListDeadLetterSourceQueuesMutationOptions<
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

export function getActionListMessageMoveTasksQueryKey(
  options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListMessageMoveTasks', '/#Action=ListMessageMoveTasks', keyArgs] as const
}

export function getActionListMessageMoveTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListMessageMoveTasksQueryKey>
  >({
    queryKey: getActionListMessageMoveTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListMessageMoveTasks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListMessageMoveTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListMessageMoveTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListMessageMoveTasksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionListMessageMoveTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListMessageMoveTasksMutationOptions<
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

export function getAccountNumberQueueNameActionListQueueTagsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ListQueueTags',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionListQueueTagsQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionListQueueTagsQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionListQueueTagsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=ListQueueTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionListQueueTags<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionListQueueTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionListQueueTagsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionListQueueTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueueTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListQueueTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListQueuesQueryKey(
  options: Parameters<(typeof client)['#Action=ListQueues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListQueues', '/#Action=ListQueues', keyArgs] as const
}

export function getActionListQueuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListQueues']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListQueuesQueryKey>
  >({
    queryKey: getActionListQueuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListQueues'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListQueues<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListQueuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListQueues']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListQueuesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionListQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListQueuesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionPurgeQueueQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=PurgeQueue',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionPurgeQueueQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionPurgeQueueQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionPurgeQueueQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=PurgeQueue'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionPurgeQueue<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionPurgeQueueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionPurgeQueueQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionPurgeQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurgeQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionPurgeQueueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionReceiveMessageQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=ReceiveMessage',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionReceiveMessageQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionReceiveMessageQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionReceiveMessageQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=ReceiveMessage'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionReceiveMessage<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionReceiveMessageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionReceiveMessageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionReceiveMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReceiveMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionReceiveMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionRemovePermissionQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=RemovePermission',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionRemovePermissionQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionRemovePermissionQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionRemovePermissionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=RemovePermission'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionRemovePermission<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionRemovePermissionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionRemovePermissionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionRemovePermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionRemovePermissionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionSendMessageQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=SendMessage',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionSendMessageQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionSendMessageQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionSendMessageQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=SendMessage'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionSendMessage<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionSendMessageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionSendMessageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSendMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSendMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionSendMessageBatchQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=SendMessageBatch',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionSendMessageBatchQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionSendMessageBatchQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionSendMessageBatchQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=SendMessageBatch'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionSendMessageBatch<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionSendMessageBatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionSendMessageBatchQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSendMessageBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendMessageBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSendMessageBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionSetQueueAttributesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=SetQueueAttributes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionSetQueueAttributesQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionSetQueueAttributesQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionSetQueueAttributesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=SetQueueAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionSetQueueAttributes<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionSetQueueAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionSetQueueAttributesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSetQueueAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetQueueAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetQueueAttributesMutationOptions<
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

export function getActionStartMessageMoveTaskQueryKey(
  options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartMessageMoveTask', '/#Action=StartMessageMoveTask', keyArgs] as const
}

export function getActionStartMessageMoveTaskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionStartMessageMoveTaskQueryKey>
  >({
    queryKey: getActionStartMessageMoveTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=StartMessageMoveTask'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionStartMessageMoveTask<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionStartMessageMoveTaskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionStartMessageMoveTaskQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionStartMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionStartMessageMoveTaskMutationOptions<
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

export function getAccountNumberQueueNameActionTagQueueQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=TagQueue',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionTagQueueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionTagQueueQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionTagQueueQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=TagQueue'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionTagQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionTagQueueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionTagQueueQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionTagQueue<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagQueue']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionTagQueueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountNumberQueueNameActionUntagQueueQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{AccountNumber}',
    '/{AccountNumber}/{QueueName}/#Action=UntagQueue',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountNumberQueueNameActionUntagQueueQueryOptions<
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
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumberQueueNameActionUntagQueueQueryKey>
  >({
    queryKey: getAccountNumberQueueNameActionUntagQueueQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['#Action=UntagQueue'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountNumberQueueNameActionUntagQueue<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountNumberQueueNameActionUntagQueueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountNumberQueueNameActionUntagQueueQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionUntagQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagQueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUntagQueueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
