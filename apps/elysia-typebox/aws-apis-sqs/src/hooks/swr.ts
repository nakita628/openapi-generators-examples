import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAccountNumberQueueNameActionAddPermissionKey(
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

export function useGetAccountNumberQueueNameActionAddPermission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionAddPermissionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=AddPermission'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionAddPermission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionAddPermissionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=AddPermission']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=AddPermission'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAddPermissionKey() {
  return ['#Action=AddPermission', '/#Action=AddPermission', 'POST'] as const
}

export function usePostActionAddPermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AddPermission']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddPermission']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAddPermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AddPermission']['post']>[0]
        options: Parameters<(typeof client)['#Action=AddPermission']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=AddPermission']['post']>[0]
            options: Parameters<(typeof client)['#Action=AddPermission']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AddPermission'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionCancelMessageMoveTaskKey(
  options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CancelMessageMoveTask', '/#Action=CancelMessageMoveTask', keyArgs] as const
}

export function useGetActionCancelMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCancelMessageMoveTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CancelMessageMoveTask'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCancelMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCancelMessageMoveTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CancelMessageMoveTask'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCancelMessageMoveTaskKey() {
  return ['#Action=CancelMessageMoveTask', '/#Action=CancelMessageMoveTask', 'POST'] as const
}

export function usePostActionCancelMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[0]
      options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCancelMessageMoveTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CancelMessageMoveTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[0]
        options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[0]
            options: Parameters<(typeof client)['#Action=CancelMessageMoveTask']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CancelMessageMoveTask'].post(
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

export function getGetAccountNumberQueueNameActionChangeMessageVisibilityKey(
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

export function useGetAccountNumberQueueNameActionChangeMessageVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionChangeMessageVisibilityKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ChangeMessageVisibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionChangeMessageVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionChangeMessageVisibilityKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ChangeMessageVisibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionChangeMessageVisibilityKey() {
  return ['#Action=ChangeMessageVisibility', '/#Action=ChangeMessageVisibility', 'POST'] as const
}

export function usePostActionChangeMessageVisibility<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibility']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibility']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[0]
      options: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionChangeMessageVisibilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibility']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[0]
        options: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[0]
            options: Parameters<(typeof client)['#Action=ChangeMessageVisibility']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ChangeMessageVisibility'].post(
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

export function getGetAccountNumberQueueNameActionChangeMessageVisibilityBatchKey(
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

export function useGetAccountNumberQueueNameActionChangeMessageVisibilityBatch<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionChangeMessageVisibilityBatchKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ChangeMessageVisibilityBatch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionChangeMessageVisibilityBatch<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionChangeMessageVisibilityBatchKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ChangeMessageVisibilityBatch']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ChangeMessageVisibilityBatch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionChangeMessageVisibilityBatchKey() {
  return [
    '#Action=ChangeMessageVisibilityBatch',
    '/#Action=ChangeMessageVisibilityBatch',
    'POST',
  ] as const
}

export function usePostActionChangeMessageVisibilityBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[0]
      options: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionChangeMessageVisibilityBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[0]
        options: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[0]
            options: Parameters<(typeof client)['#Action=ChangeMessageVisibilityBatch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ChangeMessageVisibilityBatch'].post(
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

export function getGetActionCreateQueueKey(
  options: Parameters<(typeof client)['#Action=CreateQueue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateQueue', '/#Action=CreateQueue', keyArgs] as const
}

export function useGetActionCreateQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateQueue']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateQueueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateQueue']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateQueueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateQueueKey() {
  return ['#Action=CreateQueue', '/#Action=CreateQueue', 'POST'] as const
}

export function usePostActionCreateQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateQueue']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateQueue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateQueue']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateQueue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateQueue']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateQueue'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionDeleteMessageKey(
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

export function useGetAccountNumberQueueNameActionDeleteMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionDeleteMessageKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=DeleteMessage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionDeleteMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionDeleteMessageKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=DeleteMessage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteMessageKey() {
  return ['#Action=DeleteMessage', '/#Action=DeleteMessage', 'POST'] as const
}

export function usePostActionDeleteMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMessage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteMessage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteMessage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteMessage'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionDeleteMessageBatchKey(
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

export function useGetAccountNumberQueueNameActionDeleteMessageBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionDeleteMessageBatchKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=DeleteMessageBatch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionDeleteMessageBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionDeleteMessageBatchKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteMessageBatch']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=DeleteMessageBatch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteMessageBatchKey() {
  return ['#Action=DeleteMessageBatch', '/#Action=DeleteMessageBatch', 'POST'] as const
}

export function usePostActionDeleteMessageBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMessageBatch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteMessageBatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteMessageBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteMessageBatch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteMessageBatch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteMessageBatch'].post(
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

export function getGetAccountNumberQueueNameActionDeleteQueueKey(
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

export function useGetAccountNumberQueueNameActionDeleteQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionDeleteQueueKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=DeleteQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionDeleteQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionDeleteQueueKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=DeleteQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=DeleteQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteQueueKey() {
  return ['#Action=DeleteQueue', '/#Action=DeleteQueue', 'POST'] as const
}

export function usePostActionDeleteQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteQueue']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteQueue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteQueue']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteQueue'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionGetQueueAttributesKey(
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

export function useGetAccountNumberQueueNameActionGetQueueAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionGetQueueAttributesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=GetQueueAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionGetQueueAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionGetQueueAttributesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=GetQueueAttributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=GetQueueAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetQueueAttributesKey() {
  return ['#Action=GetQueueAttributes', '/#Action=GetQueueAttributes', 'POST'] as const
}

export function usePostActionGetQueueAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueAttributes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetQueueAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetQueueAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetQueueAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetQueueAttributes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetQueueAttributes'].post(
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

export function getGetActionGetQueueUrlKey(
  options: Parameters<(typeof client)['#Action=GetQueueUrl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetQueueUrl', '/#Action=GetQueueUrl', keyArgs] as const
}

export function useGetActionGetQueueUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetQueueUrl']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetQueueUrlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetQueueUrl'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetQueueUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetQueueUrl']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetQueueUrlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetQueueUrl'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetQueueUrlKey() {
  return ['#Action=GetQueueUrl', '/#Action=GetQueueUrl', 'POST'] as const
}

export function usePostActionGetQueueUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetQueueUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetQueueUrl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetQueueUrl']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetQueueUrl'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionListDeadLetterSourceQueuesKey(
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

export function useGetAccountNumberQueueNameActionListDeadLetterSourceQueues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionListDeadLetterSourceQueuesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ListDeadLetterSourceQueues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionListDeadLetterSourceQueues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionListDeadLetterSourceQueuesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>>['#Action=ListDeadLetterSourceQueues']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ListDeadLetterSourceQueues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListDeadLetterSourceQueuesKey() {
  return [
    '#Action=ListDeadLetterSourceQueues',
    '/#Action=ListDeadLetterSourceQueues',
    'POST',
  ] as const
}

export function usePostActionListDeadLetterSourceQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListDeadLetterSourceQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListDeadLetterSourceQueues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListDeadLetterSourceQueues'].post(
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

export function getGetActionListMessageMoveTasksKey(
  options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListMessageMoveTasks', '/#Action=ListMessageMoveTasks', keyArgs] as const
}

export function useGetActionListMessageMoveTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListMessageMoveTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListMessageMoveTasks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListMessageMoveTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListMessageMoveTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListMessageMoveTasks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListMessageMoveTasksKey() {
  return ['#Action=ListMessageMoveTasks', '/#Action=ListMessageMoveTasks', 'POST'] as const
}

export function usePostActionListMessageMoveTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListMessageMoveTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListMessageMoveTasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListMessageMoveTasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListMessageMoveTasks'].post(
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

export function getGetAccountNumberQueueNameActionListQueueTagsKey(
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

export function useGetAccountNumberQueueNameActionListQueueTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionListQueueTagsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ListQueueTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionListQueueTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionListQueueTagsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ListQueueTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ListQueueTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListQueueTagsKey() {
  return ['#Action=ListQueueTags', '/#Action=ListQueueTags', 'POST'] as const
}

export function usePostActionListQueueTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueueTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListQueueTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListQueueTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListQueueTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListQueueTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListQueueTags'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionListQueuesKey(
  options: Parameters<(typeof client)['#Action=ListQueues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListQueues', '/#Action=ListQueues', keyArgs] as const
}

export function useGetActionListQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListQueues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListQueues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListQueues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListQueues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListQueues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListQueuesKey() {
  return ['#Action=ListQueues', '/#Action=ListQueues', 'POST'] as const
}

export function usePostActionListQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListQueues']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListQueues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListQueues']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListQueues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListQueues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListQueues']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListQueues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListQueues']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListQueues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListQueues'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionPurgeQueueKey(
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

export function useGetAccountNumberQueueNameActionPurgeQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionPurgeQueueKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=PurgeQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionPurgeQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionPurgeQueueKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=PurgeQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=PurgeQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionPurgeQueueKey() {
  return ['#Action=PurgeQueue', '/#Action=PurgeQueue', 'POST'] as const
}

export function usePostActionPurgeQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurgeQueue']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurgeQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionPurgeQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PurgeQueue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[0]
        options: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=PurgeQueue']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=PurgeQueue'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionReceiveMessageKey(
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

export function useGetAccountNumberQueueNameActionReceiveMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionReceiveMessageKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ReceiveMessage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionReceiveMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionReceiveMessageKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=ReceiveMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=ReceiveMessage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionReceiveMessageKey() {
  return ['#Action=ReceiveMessage', '/#Action=ReceiveMessage', 'POST'] as const
}

export function usePostActionReceiveMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReceiveMessage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ReceiveMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[0]
      options: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionReceiveMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ReceiveMessage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[0]
        options: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[0]
            options: Parameters<(typeof client)['#Action=ReceiveMessage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ReceiveMessage'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionRemovePermissionKey(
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

export function useGetAccountNumberQueueNameActionRemovePermission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionRemovePermissionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=RemovePermission'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionRemovePermission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionRemovePermissionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=RemovePermission']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=RemovePermission'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRemovePermissionKey() {
  return ['#Action=RemovePermission', '/#Action=RemovePermission', 'POST'] as const
}

export function usePostActionRemovePermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RemovePermission']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemovePermission']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRemovePermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RemovePermission']['post']>[0]
        options: Parameters<(typeof client)['#Action=RemovePermission']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=RemovePermission']['post']>[0]
            options: Parameters<(typeof client)['#Action=RemovePermission']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RemovePermission'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionSendMessageKey(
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

export function useGetAccountNumberQueueNameActionSendMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionSendMessageKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=SendMessage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionSendMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionSendMessageKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=SendMessage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSendMessageKey() {
  return ['#Action=SendMessage', '/#Action=SendMessage', 'POST'] as const
}

export function usePostActionSendMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendMessage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SendMessage']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendMessage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSendMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendMessage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SendMessage']['post']>[0]
        options: Parameters<(typeof client)['#Action=SendMessage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SendMessage']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendMessage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SendMessage'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionSendMessageBatchKey(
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

export function useGetAccountNumberQueueNameActionSendMessageBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionSendMessageBatchKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=SendMessageBatch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionSendMessageBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionSendMessageBatchKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SendMessageBatch']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=SendMessageBatch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSendMessageBatchKey() {
  return ['#Action=SendMessageBatch', '/#Action=SendMessageBatch', 'POST'] as const
}

export function usePostActionSendMessageBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendMessageBatch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendMessageBatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSendMessageBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendMessageBatch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[0]
        options: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendMessageBatch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SendMessageBatch'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionSetQueueAttributesKey(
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

export function useGetAccountNumberQueueNameActionSetQueueAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionSetQueueAttributesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=SetQueueAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionSetQueueAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionSetQueueAttributesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>>['#Action=SetQueueAttributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=SetQueueAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetQueueAttributesKey() {
  return ['#Action=SetQueueAttributes', '/#Action=SetQueueAttributes', 'POST'] as const
}

export function usePostActionSetQueueAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetQueueAttributes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetQueueAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetQueueAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetQueueAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[0]
        options: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetQueueAttributes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SetQueueAttributes'].post(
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

export function getGetActionStartMessageMoveTaskKey(
  options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartMessageMoveTask', '/#Action=StartMessageMoveTask', keyArgs] as const
}

export function useGetActionStartMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionStartMessageMoveTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=StartMessageMoveTask'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionStartMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionStartMessageMoveTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=StartMessageMoveTask'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionStartMessageMoveTaskKey() {
  return ['#Action=StartMessageMoveTask', '/#Action=StartMessageMoveTask', 'POST'] as const
}

export function usePostActionStartMessageMoveTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[0]
      options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionStartMessageMoveTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=StartMessageMoveTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[0]
        options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[0]
            options: Parameters<(typeof client)['#Action=StartMessageMoveTask']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=StartMessageMoveTask'].post(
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

export function getGetAccountNumberQueueNameActionTagQueueKey(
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

export function useGetAccountNumberQueueNameActionTagQueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionTagQueueKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)(params2)['#Action=TagQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionTagQueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionTagQueueKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=TagQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)(params2)['#Action=TagQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionTagQueueKey() {
  return ['#Action=TagQueue', '/#Action=TagQueue', 'POST'] as const
}

export function usePostActionTagQueue<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TagQueue']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=TagQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagQueue']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionTagQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=TagQueue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=TagQueue']['post']>[0]
        options: Parameters<(typeof client)['#Action=TagQueue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=TagQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=TagQueue']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=TagQueue'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumberQueueNameActionUntagQueueKey(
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

export function useGetAccountNumberQueueNameActionUntagQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionUntagQueueKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=UntagQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumberQueueNameActionUntagQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumberQueueNameActionUntagQueueKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['#Action=UntagQueue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2)['#Action=UntagQueue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUntagQueueKey() {
  return ['#Action=UntagQueue', '/#Action=UntagQueue', 'POST'] as const
}

export function usePostActionUntagQueue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagQueue']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=UntagQueue']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagQueue']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUntagQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UntagQueue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=UntagQueue']['post']>[0]
        options: Parameters<(typeof client)['#Action=UntagQueue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=UntagQueue']['post']>[0]
            options: Parameters<(typeof client)['#Action=UntagQueue']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=UntagQueue'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
