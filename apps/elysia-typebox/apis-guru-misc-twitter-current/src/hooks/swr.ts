import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_2Key() {
  return ['2'] as const
}

export function getGet2ComplianceJobsKey(
  options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs', keyArgs] as const
}

export function useGet2ComplianceJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ComplianceJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ComplianceJobsKey() {
  return ['2', '/2/compliance/jobs', 'POST'] as const
}

export function usePost2ComplianceJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
      options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ComplianceJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
        options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
            options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].compliance.jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ComplianceJobsIdKey(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs/{id}', params, keyArgs] as const
}

export function useGet2ComplianceJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ComplianceJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2DmConversationsKey() {
  return ['2', '/2/dm_conversations', 'POST'] as const
}

export function usePost2DmConversations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
      options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2DmConversationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
        options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
            options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].dm_conversations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2DmConversationsWithParticipantIdDmEventsKey(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_conversations/with/{participant_id}/dm_events', params, keyArgs] as const
}

export function useGet2DmConversationsWithParticipantIdDmEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsWithParticipantIdDmEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_conversations
          .with(params)
          .dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2DmConversationsWithParticipantIdDmEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsWithParticipantIdDmEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_conversations
          .with(params)
          .dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2DmConversationsWithParticipantIdMessagesKey() {
  return ['2', '/2/dm_conversations/with/{participant_id}/messages', 'POST'] as const
}

export function usePost2DmConversationsWithParticipantIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2DmConversationsWithParticipantIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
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
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].dm_conversations
          .with(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2DmConversationsDmConversationIdMessagesKey() {
  return ['2', '/2/dm_conversations/{dm_conversation_id}/messages', 'POST'] as const
}

export function usePost2DmConversationsDmConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2DmConversationsDmConversationIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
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
              ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .dm_conversations(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2DmConversationsIdDmEventsKey(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_conversations/{id}/dm_events', params, keyArgs] as const
}

export function useGet2DmConversationsIdDmEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsIdDmEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .dm_conversations(params)
          .dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2DmConversationsIdDmEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsIdDmEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .dm_conversations(params)
          .dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2DmEventsKey(
  options?: Parameters<(typeof client)['2']['dm_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_events', keyArgs] as const
}

export function useGet2DmEvents<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2DmEvents<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ListsKey() {
  return ['2', '/2/lists', 'POST'] as const
}

export function usePost2Lists<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['lists']['post']>[0]
      options?: Parameters<(typeof client)['2']['lists']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['lists']['post']>[0]
        options?: Parameters<(typeof client)['2']['lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['lists']['post']>[0]
            options?: Parameters<(typeof client)['2']['lists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ListsIdKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}', params, keyArgs] as const
}

export function useGet2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2ListsIdKey() {
  return ['2', '/2/lists/{id}', 'PUT'] as const
}

export function usePut2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2ListsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].lists(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ListsIdKey() {
  return ['2', '/2/lists/{id}', 'DELETE'] as const
}

export function useDelete2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ListsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].lists(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ListsIdFollowersKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/followers', params, keyArgs] as const
}

export function useGet2ListsIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ListsIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2ListsIdMembersKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/members', params, keyArgs] as const
}

export function useGet2ListsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ListsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ListsIdMembersKey() {
  return ['2', '/2/lists/{id}/members', 'POST'] as const
}

export function usePost2ListsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ListsIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].lists(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ListsIdMembersUserIdKey() {
  return ['2', '/2/lists/{id}/members/{user_id}', 'DELETE'] as const
}

export function useDelete2ListsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['lists']>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ListsIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .lists(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ListsIdTweetsKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/tweets', params, keyArgs] as const
}

export function useGet2ListsIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ListsIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2OpenapiJsonKey() {
  return ['2', '/2/openapi.json'] as const
}

export function useGet2OpenapiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2OpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2OpenapiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2OpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesKey(options: Parameters<(typeof client)['2']['spaces']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces', keyArgs] as const
}

export function useGet2Spaces<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Spaces<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesByCreatorIdsKey(
  options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/by/creator_ids', keyArgs] as const
}

export function useGet2SpacesByCreatorIds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesByCreatorIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.by.creator_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesByCreatorIds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesByCreatorIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.by.creator_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesSearchKey(
  options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/search', keyArgs] as const
}

export function useGet2SpacesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesIdKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}', params, keyArgs] as const
}

export function useGet2SpacesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesIdBuyersKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}/buyers', params, keyArgs] as const
}

export function useGet2SpacesIdBuyers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdBuyersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).buyers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesIdBuyers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdBuyersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).buyers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesIdTweetsKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}/tweets', params, keyArgs] as const
}

export function useGet2SpacesIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsKey(options: Parameters<(typeof client)['2']['tweets']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets', keyArgs] as const
}

export function useGet2Tweets<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Tweets<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2TweetsKey() {
  return ['2', '/2/tweets', 'POST'] as const
}

export function usePost2Tweets<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['tweets']['post']>[0]
      options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2TweetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['tweets']['post']>[0]
        options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['tweets']['post']>[0]
            options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2TweetsComplianceStreamKey(
  options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/compliance/stream', keyArgs] as const
}

export function useGet2TweetsComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsCountsAllKey(
  options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/counts/all', keyArgs] as const
}

export function useGet2TweetsCountsAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsCountsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.counts.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsCountsAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsCountsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.counts.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsCountsRecentKey(
  options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/counts/recent', keyArgs] as const
}

export function useGet2TweetsCountsRecent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsCountsRecentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.counts.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsCountsRecent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsCountsRecentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.counts.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsFirehoseStreamKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream', keyArgs] as const
}

export function useGet2TweetsFirehoseStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsFirehoseStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsLabelStreamKey(
  options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/label/stream', keyArgs] as const
}

export function useGet2TweetsLabelStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsLabelStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.label.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsLabelStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsLabelStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.label.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSampleStreamKey(
  options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/sample/stream', keyArgs] as const
}

export function useGet2TweetsSampleStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSampleStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.sample.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSampleStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSampleStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.sample.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSample10StreamKey(
  options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/sample10/stream', keyArgs] as const
}

export function useGet2TweetsSample10Stream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSample10StreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.sample10.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSample10Stream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSample10StreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.sample10.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSearchAllKey(
  options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/all', keyArgs] as const
}

export function useGet2TweetsSearchAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSearchRecentKey(
  options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/recent', keyArgs] as const
}

export function useGet2TweetsSearchRecent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchRecentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchRecent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchRecentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSearchStreamKey(
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream', keyArgs] as const
}

export function useGet2TweetsSearchStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSearchStreamRulesKey(
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream/rules', keyArgs] as const
}

export function useGet2TweetsSearchStreamRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.stream.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchStreamRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.stream.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2TweetsSearchStreamRulesKey() {
  return ['2', '/2/tweets/search/stream/rules', 'POST'] as const
}

export function usePost2TweetsSearchStreamRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
      options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2TweetsSearchStreamRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
        options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
            options?: Parameters<
              (typeof client)['2']['tweets']['search']['stream']['rules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets.search.stream.rules.post(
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

export function getGet2TweetsIdKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}', params, keyArgs] as const
}

export function useGet2TweetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2TweetsIdKey() {
  return ['2', '/2/tweets/{id}', 'DELETE'] as const
}

export function useDelete2TweetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2TweetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2TweetsIdLikingUsersKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/liking_users', params, keyArgs] as const
}

export function useGet2TweetsIdLikingUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdLikingUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).liking_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsIdLikingUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdLikingUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).liking_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsIdQuoteTweetsKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/quote_tweets', params, keyArgs] as const
}

export function useGet2TweetsIdQuoteTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdQuoteTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).quote_tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsIdQuoteTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdQuoteTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).quote_tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsIdRetweetedByKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/retweeted_by', params, keyArgs] as const
}

export function useGet2TweetsIdRetweetedBy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdRetweetedByKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).retweeted_by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsIdRetweetedBy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdRetweetedByKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).retweeted_by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2TweetsTweetIdHiddenKey() {
  return ['2', '/2/tweets/{tweet_id}/hidden', 'PUT'] as const
}

export function usePut2TweetsTweetIdHidden<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2TweetsTweetIdHiddenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets(params).hidden.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersKey(options: Parameters<(typeof client)['2']['users']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users', keyArgs] as const
}

export function useGet2Users<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Users<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersByKey(
  options: Parameters<(typeof client)['2']['users']['by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/by', keyArgs] as const
}

export function useGet2UsersBy<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['by']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersByKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersBy<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['by']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersByKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersByUsernameUsernameKey(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/by/username/{username}', params, keyArgs] as const
}

export function useGet2UsersByUsernameUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersByUsernameUsernameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.by.username(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersByUsernameUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersByUsernameUsernameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.by.username(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersComplianceStreamKey(
  options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/compliance/stream', keyArgs] as const
}

export function useGet2UsersComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersMeKey(
  options?: Parameters<(typeof client)['2']['users']['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/me', keyArgs] as const
}

export function useGet2UsersMe<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersMe<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}', params, keyArgs] as const
}

export function useGet2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdBlockingKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/blocking', params, keyArgs] as const
}

export function useGet2UsersIdBlocking<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBlockingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).blocking.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdBlocking<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBlockingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).blocking.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdBlockingKey() {
  return ['2', '/2/users/{id}/blocking', 'POST'] as const
}

export function usePost2UsersIdBlocking<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdBlockingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).blocking.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdBookmarksKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/bookmarks', params, keyArgs] as const
}

export function useGet2UsersIdBookmarks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBookmarksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).bookmarks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdBookmarks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBookmarksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).bookmarks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdBookmarksKey() {
  return ['2', '/2/users/{id}/bookmarks', 'POST'] as const
}

export function usePost2UsersIdBookmarks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdBookmarksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .bookmarks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdBookmarksTweetIdKey() {
  return ['2', '/2/users/{id}/bookmarks/{tweet_id}', 'DELETE'] as const
}

export function useDelete2UsersIdBookmarksTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdBookmarksTweetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .bookmarks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdFollowedListsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/followed_lists', params, keyArgs] as const
}

export function useGet2UsersIdFollowedLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).followed_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdFollowedLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).followed_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdFollowedListsKey() {
  return ['2', '/2/users/{id}/followed_lists', 'POST'] as const
}

export function usePost2UsersIdFollowedLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdFollowedListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['users']>['followed_lists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .followed_lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdFollowedListsListIdKey() {
  return ['2', '/2/users/{id}/followed_lists/{list_id}', 'DELETE'] as const
}

export function useDelete2UsersIdFollowedListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdFollowedListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .followed_lists(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdFollowersKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/followers', params, keyArgs] as const
}

export function useGet2UsersIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdFollowingKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/following', params, keyArgs] as const
}

export function useGet2UsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdFollowingKey() {
  return ['2', '/2/users/{id}/following', 'POST'] as const
}

export function usePost2UsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdFollowingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .following.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdLikedTweetsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/liked_tweets', params, keyArgs] as const
}

export function useGet2UsersIdLikedTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdLikedTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).liked_tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdLikedTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdLikedTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).liked_tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdLikesKey() {
  return ['2', '/2/users/{id}/likes', 'POST'] as const
}

export function usePost2UsersIdLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdLikesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).likes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdLikesTweetIdKey() {
  return ['2', '/2/users/{id}/likes/{tweet_id}', 'DELETE'] as const
}

export function useDelete2UsersIdLikesTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['likes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdLikesTweetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .likes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdListMembershipsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/list_memberships', params, keyArgs] as const
}

export function useGet2UsersIdListMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdListMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).list_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdListMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdListMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).list_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdMentionsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/mentions', params, keyArgs] as const
}

export function useGet2UsersIdMentions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdMentionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).mentions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdMentions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdMentionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).mentions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdMutingKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/muting', params, keyArgs] as const
}

export function useGet2UsersIdMuting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdMutingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).muting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdMuting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdMutingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).muting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdMutingKey() {
  return ['2', '/2/users/{id}/muting', 'POST'] as const
}

export function usePost2UsersIdMuting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdMutingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).muting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdOwnedListsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/owned_lists', params, keyArgs] as const
}

export function useGet2UsersIdOwnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdOwnedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).owned_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdOwnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdOwnedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).owned_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdPinnedListsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/pinned_lists', params, keyArgs] as const
}

export function useGet2UsersIdPinnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdPinnedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).pinned_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdPinnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdPinnedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).pinned_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdPinnedListsKey() {
  return ['2', '/2/users/{id}/pinned_lists', 'POST'] as const
}

export function usePost2UsersIdPinnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdPinnedListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .pinned_lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdPinnedListsListIdKey() {
  return ['2', '/2/users/{id}/pinned_lists/{list_id}', 'DELETE'] as const
}

export function useDelete2UsersIdPinnedListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdPinnedListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .pinned_lists(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2UsersIdRetweetsKey() {
  return ['2', '/2/users/{id}/retweets', 'POST'] as const
}

export function usePost2UsersIdRetweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdRetweetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).retweets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdRetweetsSourceTweetIdKey() {
  return ['2', '/2/users/{id}/retweets/{source_tweet_id}', 'DELETE'] as const
}

export function useDelete2UsersIdRetweetsSourceTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdRetweetsSourceTweetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .retweets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdTimelinesReverseChronologicalKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/timelines/reverse_chronological', params, keyArgs] as const
}

export function useGet2UsersIdTimelinesReverseChronological<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdTimelinesReverseChronologicalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .users(params)
          .timelines.reverse_chronological.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdTimelinesReverseChronological<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdTimelinesReverseChronologicalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .users(params)
          .timelines.reverse_chronological.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdTweetsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/tweets', params, keyArgs] as const
}

export function useGet2UsersIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2UsersSourceUserIdBlockingTargetUserIdKey() {
  return ['2', '/2/users/{source_user_id}/blocking/{target_user_id}', 'DELETE'] as const
}

export function useDelete2UsersSourceUserIdBlockingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersSourceUserIdBlockingTargetUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .blocking(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersSourceUserIdFollowingTargetUserIdKey() {
  return ['2', '/2/users/{source_user_id}/following/{target_user_id}', 'DELETE'] as const
}

export function useDelete2UsersSourceUserIdFollowingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['following']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersSourceUserIdFollowingTargetUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .following(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersSourceUserIdMutingTargetUserIdKey() {
  return ['2', '/2/users/{source_user_id}/muting/{target_user_id}', 'DELETE'] as const
}

export function useDelete2UsersSourceUserIdMutingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['muting']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersSourceUserIdMutingTargetUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .muting(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
