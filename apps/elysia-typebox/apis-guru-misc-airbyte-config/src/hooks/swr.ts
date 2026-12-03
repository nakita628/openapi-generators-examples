import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AttemptSaveStatsKey() {
  return ['v1', '/v1/attempt/save_stats', 'POST'] as const
}

export function usePostV1AttemptSaveStats<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.save_stats.post>[0]
      options?: Parameters<typeof client.v1.attempt.save_stats.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptSaveStatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.save_stats.post>[0]
        options?: Parameters<typeof client.v1.attempt.save_stats.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.save_stats.post>[0]
            options?: Parameters<typeof client.v1.attempt.save_stats.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.save_stats.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AttemptSaveSyncConfigKey() {
  return ['v1', '/v1/attempt/save_sync_config', 'POST'] as const
}

export function usePostV1AttemptSaveSyncConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.save_sync_config.post>[0]
      options?: Parameters<typeof client.v1.attempt.save_sync_config.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptSaveSyncConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.save_sync_config.post>[0]
        options?: Parameters<typeof client.v1.attempt.save_sync_config.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.save_sync_config.post>[0]
            options?: Parameters<typeof client.v1.attempt.save_sync_config.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.save_sync_config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AttemptSetWorkflowInAttemptKey() {
  return ['v1', '/v1/attempt/set_workflow_in_attempt', 'POST'] as const
}

export function usePostV1AttemptSetWorkflowInAttempt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.set_workflow_in_attempt.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.attempt.set_workflow_in_attempt.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[0]
      options?: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptSetWorkflowInAttemptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.attempt.set_workflow_in_attempt.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[0]
        options?: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[0]
            options?: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.set_workflow_in_attempt.post(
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

export function getPostV1ConnectionsCreateKey() {
  return ['v1', '/v1/connections/create', 'POST'] as const
}

export function usePostV1ConnectionsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.create.post>[0]
      options?: Parameters<typeof client.v1.connections.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.create.post>[0]
        options?: Parameters<typeof client.v1.connections.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.create.post>[0]
            options?: Parameters<typeof client.v1.connections.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsDeleteKey() {
  return ['v1', '/v1/connections/delete', 'POST'] as const
}

export function usePostV1ConnectionsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.delete.post>[0]
      options?: Parameters<typeof client.v1.connections.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.delete.post>[0]
        options?: Parameters<typeof client.v1.connections.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.delete.post>[0]
            options?: Parameters<typeof client.v1.connections.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsGetKey() {
  return ['v1', '/v1/connections/get', 'POST'] as const
}

export function usePostV1ConnectionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.get.post>[0]
      options?: Parameters<typeof client.v1.connections.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.connections.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.get.post>[0]
        options?: Parameters<typeof client.v1.connections.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.get.post>[0]
            options?: Parameters<typeof client.v1.connections.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsListKey() {
  return ['v1', '/v1/connections/list', 'POST'] as const
}

export function usePostV1ConnectionsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.list.post>[0]
      options?: Parameters<typeof client.v1.connections.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.connections.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.list.post>[0]
        options?: Parameters<typeof client.v1.connections.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.list.post>[0]
            options?: Parameters<typeof client.v1.connections.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsListAllKey() {
  return ['v1', '/v1/connections/list_all', 'POST'] as const
}

export function usePostV1ConnectionsListAll<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.list_all.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.list_all.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.list_all.post>[0]
      options?: Parameters<typeof client.v1.connections.list_all.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsListAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.list_all.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.list_all.post>[0]
        options?: Parameters<typeof client.v1.connections.list_all.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.list_all.post>[0]
            options?: Parameters<typeof client.v1.connections.list_all.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.list_all.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsResetKey() {
  return ['v1', '/v1/connections/reset', 'POST'] as const
}

export function usePostV1ConnectionsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.reset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.reset.post>[0]
      options?: Parameters<typeof client.v1.connections.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.reset.post>[0]
        options?: Parameters<typeof client.v1.connections.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.reset.post>[0]
            options?: Parameters<typeof client.v1.connections.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsSearchKey() {
  return ['v1', '/v1/connections/search', 'POST'] as const
}

export function usePostV1ConnectionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.search.post>[0]
      options?: Parameters<typeof client.v1.connections.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.search.post>[0]
        options?: Parameters<typeof client.v1.connections.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.search.post>[0]
            options?: Parameters<typeof client.v1.connections.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsSyncKey() {
  return ['v1', '/v1/connections/sync', 'POST'] as const
}

export function usePostV1ConnectionsSync<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.sync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.sync.post>[0]
      options?: Parameters<typeof client.v1.connections.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.connections.sync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.sync.post>[0]
        options?: Parameters<typeof client.v1.connections.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.sync.post>[0]
            options?: Parameters<typeof client.v1.connections.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsUpdateKey() {
  return ['v1', '/v1/connections/update', 'POST'] as const
}

export function usePostV1ConnectionsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.update.post>[0]
      options?: Parameters<typeof client.v1.connections.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.update.post>[0]
        options?: Parameters<typeof client.v1.connections.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.update.post>[0]
            options?: Parameters<typeof client.v1.connections.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationDefinitionSpecificationsGetKey() {
  return ['v1', '/v1/destination_definition_specifications/get', 'POST'] as const
}

export function usePostV1DestinationDefinitionSpecificationsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definition_specifications.get.post>[0]
      options?: Parameters<typeof client.v1.destination_definition_specifications.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionSpecificationsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definition_specifications.get.post>[0]
        options?: Parameters<typeof client.v1.destination_definition_specifications.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definition_specifications.get.post>[0]
            options?: Parameters<typeof client.v1.destination_definition_specifications.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definition_specifications.get.post(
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

export function getPostV1DestinationDefinitionsCreateCustomKey() {
  return ['v1', '/v1/destination_definitions/create_custom', 'POST'] as const
}

export function usePostV1DestinationDefinitionsCreateCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.create_custom.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.create_custom.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsCreateCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.create_custom.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.create_custom.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.create_custom.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.create_custom.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.create_custom.post(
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

export function getPostV1DestinationDefinitionsDeleteKey() {
  return ['v1', '/v1/destination_definitions/delete', 'POST'] as const
}

export function usePostV1DestinationDefinitionsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.delete.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.delete.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.delete.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.delete.post(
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

export function getPostV1DestinationDefinitionsGetKey() {
  return ['v1', '/v1/destination_definitions/get', 'POST'] as const
}

export function usePostV1DestinationDefinitionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.get.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.get.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.get.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.get.post(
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

export function getPostV1DestinationDefinitionsGetForWorkspaceKey() {
  return ['v1', '/v1/destination_definitions/get_for_workspace', 'POST'] as const
}

export function usePostV1DestinationDefinitionsGetForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsGetForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.get_for_workspace.post(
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

export function getPostV1DestinationDefinitionsGrantDefinitionKey() {
  return ['v1', '/v1/destination_definitions/grant_definition', 'POST'] as const
}

export function usePostV1DestinationDefinitionsGrantDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsGrantDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.grant_definition.post(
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

export function getPostV1DestinationDefinitionsListKey() {
  return ['v1', '/v1/destination_definitions/list', 'POST'] as const
}

export function usePostV1DestinationDefinitionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.destination_definitions.list.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.destination_definitions.list.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.destination_definitions.list.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.list.post(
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

export function getPostV1DestinationDefinitionsListForWorkspaceKey() {
  return ['v1', '/v1/destination_definitions/list_for_workspace', 'POST'] as const
}

export function usePostV1DestinationDefinitionsListForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsListForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[0]
            options?: Parameters<
              typeof client.v1.destination_definitions.list_for_workspace.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.list_for_workspace.post(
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

export function getPostV1DestinationDefinitionsListLatestKey() {
  return ['v1', '/v1/destination_definitions/list_latest', 'POST'] as const
}

export function usePostV1DestinationDefinitionsListLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsListLatestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.list_latest.post(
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

export function getPostV1DestinationDefinitionsListPrivateKey() {
  return ['v1', '/v1/destination_definitions/list_private', 'POST'] as const
}

export function usePostV1DestinationDefinitionsListPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.list_private.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list_private.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsListPrivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.list_private.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.list_private.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.list_private.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.list_private.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.list_private.post(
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

export function getPostV1DestinationDefinitionsRevokeDefinitionKey() {
  return ['v1', '/v1/destination_definitions/revoke_definition', 'POST'] as const
}

export function usePostV1DestinationDefinitionsRevokeDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsRevokeDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.revoke_definition.post(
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

export function getPostV1DestinationDefinitionsUpdateKey() {
  return ['v1', '/v1/destination_definitions/update', 'POST'] as const
}

export function usePostV1DestinationDefinitionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.update.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.update.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.update.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.update.post(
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

export function getPostV1DestinationOauthsCompleteOauthKey() {
  return ['v1', '/v1/destination_oauths/complete_oauth', 'POST'] as const
}

export function usePostV1DestinationOauthsCompleteOauth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[0]
      options?: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationOauthsCompleteOauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[0]
        options?: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[0]
            options?: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_oauths.complete_oauth.post(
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

export function getPostV1DestinationOauthsGetConsentUrlKey() {
  return ['v1', '/v1/destination_oauths/get_consent_url', 'POST'] as const
}

export function usePostV1DestinationOauthsGetConsentUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[0]
      options?: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationOauthsGetConsentUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[0]
        options?: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[0]
            options?: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_oauths.get_consent_url.post(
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

export function getPostV1DestinationOauthsOauthParamsCreateKey() {
  return ['v1', '/v1/destination_oauths/oauth_params/create', 'POST'] as const
}

export function usePostV1DestinationOauthsOauthParamsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[0]
      options?: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationOauthsOauthParamsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[0]
        options?: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[0]
            options?: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_oauths.oauth_params.create.post(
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

export function getPostV1DestinationsCheckConnectionKey() {
  return ['v1', '/v1/destinations/check_connection', 'POST'] as const
}

export function usePostV1DestinationsCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.check_connection.post>[0]
      options?: Parameters<typeof client.v1.destinations.check_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsCheckConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.check_connection.post>[0]
        options?: Parameters<typeof client.v1.destinations.check_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.check_connection.post>[0]
            options?: Parameters<typeof client.v1.destinations.check_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.check_connection.post(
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

export function getPostV1DestinationsCheckConnectionForUpdateKey() {
  return ['v1', '/v1/destinations/check_connection_for_update', 'POST'] as const
}

export function usePostV1DestinationsCheckConnectionForUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[0]
      options?: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsCheckConnectionForUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[0]
        options?: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[0]
            options?: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.check_connection_for_update.post(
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

export function getPostV1DestinationsCloneKey() {
  return ['v1', '/v1/destinations/clone', 'POST'] as const
}

export function usePostV1DestinationsClone<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.clone.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.destinations.clone.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.clone.post>[0]
      options?: Parameters<typeof client.v1.destinations.clone.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.clone.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.clone.post>[0]
        options?: Parameters<typeof client.v1.destinations.clone.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.clone.post>[0]
            options?: Parameters<typeof client.v1.destinations.clone.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsCreateKey() {
  return ['v1', '/v1/destinations/create', 'POST'] as const
}

export function usePostV1DestinationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.create.post>[0]
      options?: Parameters<typeof client.v1.destinations.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.create.post>[0]
        options?: Parameters<typeof client.v1.destinations.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.create.post>[0]
            options?: Parameters<typeof client.v1.destinations.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsDeleteKey() {
  return ['v1', '/v1/destinations/delete', 'POST'] as const
}

export function usePostV1DestinationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.delete.post>[0]
      options?: Parameters<typeof client.v1.destinations.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.delete.post>[0]
        options?: Parameters<typeof client.v1.destinations.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.delete.post>[0]
            options?: Parameters<typeof client.v1.destinations.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsGetKey() {
  return ['v1', '/v1/destinations/get', 'POST'] as const
}

export function usePostV1DestinationsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.destinations.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.get.post>[0]
      options?: Parameters<typeof client.v1.destinations.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.destinations.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.get.post>[0]
        options?: Parameters<typeof client.v1.destinations.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.get.post>[0]
            options?: Parameters<typeof client.v1.destinations.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsListKey() {
  return ['v1', '/v1/destinations/list', 'POST'] as const
}

export function usePostV1DestinationsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.destinations.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.list.post>[0]
      options?: Parameters<typeof client.v1.destinations.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.list.post>[0]
        options?: Parameters<typeof client.v1.destinations.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.list.post>[0]
            options?: Parameters<typeof client.v1.destinations.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsSearchKey() {
  return ['v1', '/v1/destinations/search', 'POST'] as const
}

export function usePostV1DestinationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.search.post>[0]
      options?: Parameters<typeof client.v1.destinations.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.search.post>[0]
        options?: Parameters<typeof client.v1.destinations.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.search.post>[0]
            options?: Parameters<typeof client.v1.destinations.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsUpdateKey() {
  return ['v1', '/v1/destinations/update', 'POST'] as const
}

export function usePostV1DestinationsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.update.post>[0]
      options?: Parameters<typeof client.v1.destinations.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.update.post>[0]
        options?: Parameters<typeof client.v1.destinations.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.update.post>[0]
            options?: Parameters<typeof client.v1.destinations.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1HealthKey() {
  return ['v1', '/v1/health'] as const
}

export function useGetV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1JobsCancelKey() {
  return ['v1', '/v1/jobs/cancel', 'POST'] as const
}

export function usePostV1JobsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.cancel.post>[0]
      options?: Parameters<typeof client.v1.jobs.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.cancel.post>[0]
        options?: Parameters<typeof client.v1.jobs.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.cancel.post>[0]
            options?: Parameters<typeof client.v1.jobs.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsGetKey() {
  return ['v1', '/v1/jobs/get', 'POST'] as const
}

export function usePostV1JobsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get.post>[0]
      options?: Parameters<typeof client.v1.jobs.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get.post>[0]
        options?: Parameters<typeof client.v1.jobs.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get.post>[0]
            options?: Parameters<typeof client.v1.jobs.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsGetDebugInfoKey() {
  return ['v1', '/v1/jobs/get_debug_info', 'POST'] as const
}

export function usePostV1JobsGetDebugInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_debug_info.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_debug_info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetDebugInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_debug_info.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_debug_info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_debug_info.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_debug_info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_debug_info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsGetLastReplicationJobKey() {
  return ['v1', '/v1/jobs/get_last_replication_job', 'POST'] as const
}

export function usePostV1JobsGetLastReplicationJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetLastReplicationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_last_replication_job.post(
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

export function getPostV1JobsGetLightKey() {
  return ['v1', '/v1/jobs/get_light', 'POST'] as const
}

export function usePostV1JobsGetLight<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_light.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_light.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetLightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_light.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_light.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_light.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_light.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_light.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsGetNormalizationStatusKey() {
  return ['v1', '/v1/jobs/get_normalization_status', 'POST'] as const
}

export function usePostV1JobsGetNormalizationStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.get_normalization_status.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_normalization_status.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_normalization_status.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_normalization_status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetNormalizationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.get_normalization_status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_normalization_status.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_normalization_status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_normalization_status.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_normalization_status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_normalization_status.post(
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

export function getPostV1JobsListKey() {
  return ['v1', '/v1/jobs/list', 'POST'] as const
}

export function usePostV1JobsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.list.post>[0]
      options?: Parameters<typeof client.v1.jobs.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.list.post>[0]
        options?: Parameters<typeof client.v1.jobs.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.list.post>[0]
            options?: Parameters<typeof client.v1.jobs.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1LogsGetKey() {
  return ['v1', '/v1/logs/get', 'POST'] as const
}

export function usePostV1LogsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.logs.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.logs.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.logs.get.post>[0]
      options?: Parameters<typeof client.v1.logs.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LogsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.logs.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.logs.get.post>[0]
        options?: Parameters<typeof client.v1.logs.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.logs.get.post>[0]
            options?: Parameters<typeof client.v1.logs.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.logs.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1NotificationsTryKey() {
  return ['v1', '/v1/notifications/try', 'POST'] as const
}

export function usePostV1NotificationsTry<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notifications.try.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.notifications.try.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.notifications.try.post>[0]
      options?: Parameters<typeof client.v1.notifications.try.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotificationsTryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.notifications.try.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.notifications.try.post>[0]
        options?: Parameters<typeof client.v1.notifications.try.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.notifications.try.post>[0]
            options?: Parameters<typeof client.v1.notifications.try.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications.try.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OpenapiKey() {
  return ['v1', '/v1/openapi'] as const
}

export function useGetV1Openapi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.openapi.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.openapi.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1OpenapiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Openapi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.openapi.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.openapi.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1OpenapiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OperationsCheckKey() {
  return ['v1', '/v1/operations/check', 'POST'] as const
}

export function usePostV1OperationsCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.check.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.check.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.check.post>[0]
      options?: Parameters<typeof client.v1.operations.check.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.operations.check.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.check.post>[0]
        options?: Parameters<typeof client.v1.operations.check.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.check.post>[0]
            options?: Parameters<typeof client.v1.operations.check.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsCreateKey() {
  return ['v1', '/v1/operations/create', 'POST'] as const
}

export function usePostV1OperationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.create.post>[0]
      options?: Parameters<typeof client.v1.operations.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.operations.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.create.post>[0]
        options?: Parameters<typeof client.v1.operations.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.create.post>[0]
            options?: Parameters<typeof client.v1.operations.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsDeleteKey() {
  return ['v1', '/v1/operations/delete', 'POST'] as const
}

export function usePostV1OperationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.delete.post>[0]
      options?: Parameters<typeof client.v1.operations.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.operations.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.delete.post>[0]
        options?: Parameters<typeof client.v1.operations.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.delete.post>[0]
            options?: Parameters<typeof client.v1.operations.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsGetKey() {
  return ['v1', '/v1/operations/get', 'POST'] as const
}

export function usePostV1OperationsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.get.post>[0]
      options?: Parameters<typeof client.v1.operations.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.operations.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.get.post>[0]
        options?: Parameters<typeof client.v1.operations.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.get.post>[0]
            options?: Parameters<typeof client.v1.operations.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsListKey() {
  return ['v1', '/v1/operations/list', 'POST'] as const
}

export function usePostV1OperationsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.list.post>[0]
      options?: Parameters<typeof client.v1.operations.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.operations.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.list.post>[0]
        options?: Parameters<typeof client.v1.operations.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.list.post>[0]
            options?: Parameters<typeof client.v1.operations.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsUpdateKey() {
  return ['v1', '/v1/operations/update', 'POST'] as const
}

export function usePostV1OperationsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.update.post>[0]
      options?: Parameters<typeof client.v1.operations.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.operations.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.update.post>[0]
        options?: Parameters<typeof client.v1.operations.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.update.post>[0]
            options?: Parameters<typeof client.v1.operations.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SchedulerDestinationsCheckConnectionKey() {
  return ['v1', '/v1/scheduler/destinations/check_connection', 'POST'] as const
}

export function usePostV1SchedulerDestinationsCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[0]
      options?: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SchedulerDestinationsCheckConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[0]
        options?: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[0]
            options?: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scheduler.destinations.check_connection.post(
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

export function getPostV1SchedulerSourcesCheckConnectionKey() {
  return ['v1', '/v1/scheduler/sources/check_connection', 'POST'] as const
}

export function usePostV1SchedulerSourcesCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[0]
      options?: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SchedulerSourcesCheckConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[0]
        options?: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[0]
            options?: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scheduler.sources.check_connection.post(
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

export function getPostV1SchedulerSourcesDiscoverSchemaKey() {
  return ['v1', '/v1/scheduler/sources/discover_schema', 'POST'] as const
}

export function usePostV1SchedulerSourcesDiscoverSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[0]
      options?: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SchedulerSourcesDiscoverSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[0]
        options?: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[0]
            options?: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scheduler.sources.discover_schema.post(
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

export function getPostV1SourceDefinitionSpecificationsGetKey() {
  return ['v1', '/v1/source_definition_specifications/get', 'POST'] as const
}

export function usePostV1SourceDefinitionSpecificationsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definition_specifications.get.post>[0]
      options?: Parameters<typeof client.v1.source_definition_specifications.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionSpecificationsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definition_specifications.get.post>[0]
        options?: Parameters<typeof client.v1.source_definition_specifications.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definition_specifications.get.post>[0]
            options?: Parameters<typeof client.v1.source_definition_specifications.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definition_specifications.get.post(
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

export function getPostV1SourceDefinitionsCreateCustomKey() {
  return ['v1', '/v1/source_definitions/create_custom', 'POST'] as const
}

export function usePostV1SourceDefinitionsCreateCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.create_custom.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.create_custom.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsCreateCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.create_custom.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.create_custom.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.create_custom.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.create_custom.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.create_custom.post(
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

export function getPostV1SourceDefinitionsDeleteKey() {
  return ['v1', '/v1/source_definitions/delete', 'POST'] as const
}

export function usePostV1SourceDefinitionsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.delete.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.delete.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.delete.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.delete.post(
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

export function getPostV1SourceDefinitionsGetKey() {
  return ['v1', '/v1/source_definitions/get', 'POST'] as const
}

export function usePostV1SourceDefinitionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.get.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.get.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.get.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourceDefinitionsGetForWorkspaceKey() {
  return ['v1', '/v1/source_definitions/get_for_workspace', 'POST'] as const
}

export function usePostV1SourceDefinitionsGetForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsGetForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.get_for_workspace.post(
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

export function getPostV1SourceDefinitionsGrantDefinitionKey() {
  return ['v1', '/v1/source_definitions/grant_definition', 'POST'] as const
}

export function usePostV1SourceDefinitionsGrantDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.grant_definition.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.grant_definition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsGrantDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.grant_definition.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.grant_definition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.grant_definition.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.grant_definition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.grant_definition.post(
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

export function getPostV1SourceDefinitionsListKey() {
  return ['v1', '/v1/source_definitions/list', 'POST'] as const
}

export function usePostV1SourceDefinitionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.source_definitions.list.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.source_definitions.list.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.source_definitions.list.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourceDefinitionsListForWorkspaceKey() {
  return ['v1', '/v1/source_definitions/list_for_workspace', 'POST'] as const
}

export function usePostV1SourceDefinitionsListForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.list_for_workspace.post(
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

export function getPostV1SourceDefinitionsListLatestKey() {
  return ['v1', '/v1/source_definitions/list_latest', 'POST'] as const
}

export function usePostV1SourceDefinitionsListLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.source_definitions.list_latest.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_latest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListLatestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.source_definitions.list_latest.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.list_latest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.source_definitions.list_latest.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list_latest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.list_latest.post(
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

export function getPostV1SourceDefinitionsListPrivateKey() {
  return ['v1', '/v1/source_definitions/list_private', 'POST'] as const
}

export function usePostV1SourceDefinitionsListPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.list_private.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_private.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListPrivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.list_private.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.list_private.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.list_private.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list_private.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.list_private.post(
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

export function getPostV1SourceDefinitionsRevokeDefinitionKey() {
  return ['v1', '/v1/source_definitions/revoke_definition', 'POST'] as const
}

export function usePostV1SourceDefinitionsRevokeDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsRevokeDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.revoke_definition.post(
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

export function getPostV1SourceDefinitionsUpdateKey() {
  return ['v1', '/v1/source_definitions/update', 'POST'] as const
}

export function usePostV1SourceDefinitionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.update.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.update.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.update.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.update.post(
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

export function getPostV1SourceOauthsCompleteOauthKey() {
  return ['v1', '/v1/source_oauths/complete_oauth', 'POST'] as const
}

export function usePostV1SourceOauthsCompleteOauth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceOauthsCompleteOauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[0]
        options?: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_oauths.complete_oauth.post(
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

export function getPostV1SourceOauthsGetConsentUrlKey() {
  return ['v1', '/v1/source_oauths/get_consent_url', 'POST'] as const
}

export function usePostV1SourceOauthsGetConsentUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceOauthsGetConsentUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[0]
        options?: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_oauths.get_consent_url.post(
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

export function getPostV1SourceOauthsOauthParamsCreateKey() {
  return ['v1', '/v1/source_oauths/oauth_params/create', 'POST'] as const
}

export function usePostV1SourceOauthsOauthParamsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceOauthsOauthParamsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[0]
        options?: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_oauths.oauth_params.create.post(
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

export function getPostV1SourcesCheckConnectionKey() {
  return ['v1', '/v1/sources/check_connection', 'POST'] as const
}

export function usePostV1SourcesCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.check_connection.post>[0]
      options?: Parameters<typeof client.v1.sources.check_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesCheckConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.check_connection.post>[0]
        options?: Parameters<typeof client.v1.sources.check_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.check_connection.post>[0]
            options?: Parameters<typeof client.v1.sources.check_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.check_connection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesCheckConnectionForUpdateKey() {
  return ['v1', '/v1/sources/check_connection_for_update', 'POST'] as const
}

export function usePostV1SourcesCheckConnectionForUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.check_connection_for_update.post>[0]
      options?: Parameters<typeof client.v1.sources.check_connection_for_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesCheckConnectionForUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.check_connection_for_update.post>[0]
        options?: Parameters<typeof client.v1.sources.check_connection_for_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.check_connection_for_update.post>[0]
            options?: Parameters<typeof client.v1.sources.check_connection_for_update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.check_connection_for_update.post(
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

export function getPostV1SourcesCloneKey() {
  return ['v1', '/v1/sources/clone', 'POST'] as const
}

export function usePostV1SourcesClone<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.clone.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.clone.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.clone.post>[0]
      options?: Parameters<typeof client.v1.sources.clone.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.clone.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.clone.post>[0]
        options?: Parameters<typeof client.v1.sources.clone.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.clone.post>[0]
            options?: Parameters<typeof client.v1.sources.clone.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesCreateKey() {
  return ['v1', '/v1/sources/create', 'POST'] as const
}

export function usePostV1SourcesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.create.post>[0]
      options?: Parameters<typeof client.v1.sources.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.create.post>[0]
        options?: Parameters<typeof client.v1.sources.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.create.post>[0]
            options?: Parameters<typeof client.v1.sources.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesDeleteKey() {
  return ['v1', '/v1/sources/delete', 'POST'] as const
}

export function usePostV1SourcesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.delete.post>[0]
      options?: Parameters<typeof client.v1.sources.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.delete.post>[0]
        options?: Parameters<typeof client.v1.sources.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.delete.post>[0]
            options?: Parameters<typeof client.v1.sources.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesDiscoverSchemaKey() {
  return ['v1', '/v1/sources/discover_schema', 'POST'] as const
}

export function usePostV1SourcesDiscoverSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.discover_schema.post>[0]
      options?: Parameters<typeof client.v1.sources.discover_schema.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesDiscoverSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.discover_schema.post>[0]
        options?: Parameters<typeof client.v1.sources.discover_schema.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.discover_schema.post>[0]
            options?: Parameters<typeof client.v1.sources.discover_schema.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.discover_schema.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesGetKey() {
  return ['v1', '/v1/sources/get', 'POST'] as const
}

export function usePostV1SourcesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.get.post>[0]
      options?: Parameters<typeof client.v1.sources.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.get.post>[0]
        options?: Parameters<typeof client.v1.sources.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.get.post>[0]
            options?: Parameters<typeof client.v1.sources.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesListKey() {
  return ['v1', '/v1/sources/list', 'POST'] as const
}

export function usePostV1SourcesList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.list.post>[0]
      options?: Parameters<typeof client.v1.sources.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.list.post>[0]
        options?: Parameters<typeof client.v1.sources.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.list.post>[0]
            options?: Parameters<typeof client.v1.sources.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesMostRecentSourceActorCatalogKey() {
  return ['v1', '/v1/sources/most_recent_source_actor_catalog', 'POST'] as const
}

export function usePostV1SourcesMostRecentSourceActorCatalog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[0]
      options?: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesMostRecentSourceActorCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[0]
        options?: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[0]
            options?: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.most_recent_source_actor_catalog.post(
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

export function getPostV1SourcesSearchKey() {
  return ['v1', '/v1/sources/search', 'POST'] as const
}

export function usePostV1SourcesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.search.post>[0]
      options?: Parameters<typeof client.v1.sources.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.search.post>[0]
        options?: Parameters<typeof client.v1.sources.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.search.post>[0]
            options?: Parameters<typeof client.v1.sources.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesUpdateKey() {
  return ['v1', '/v1/sources/update', 'POST'] as const
}

export function usePostV1SourcesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.update.post>[0]
      options?: Parameters<typeof client.v1.sources.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.update.post>[0]
        options?: Parameters<typeof client.v1.sources.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.update.post>[0]
            options?: Parameters<typeof client.v1.sources.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesWriteDiscoverCatalogResultKey() {
  return ['v1', '/v1/sources/write_discover_catalog_result', 'POST'] as const
}

export function usePostV1SourcesWriteDiscoverCatalogResult<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[0]
      options?: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesWriteDiscoverCatalogResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[0]
        options?: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[0]
            options?: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.write_discover_catalog_result.post(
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

export function getPostV1StateCreateOrUpdateKey() {
  return ['v1', '/v1/state/create_or_update', 'POST'] as const
}

export function usePostV1StateCreateOrUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.state.create_or_update.post>[0]
      options?: Parameters<typeof client.v1.state.create_or_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StateCreateOrUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.state.create_or_update.post>[0]
        options?: Parameters<typeof client.v1.state.create_or_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.state.create_or_update.post>[0]
            options?: Parameters<typeof client.v1.state.create_or_update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.state.create_or_update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1StateGetKey() {
  return ['v1', '/v1/state/get', 'POST'] as const
}

export function usePostV1StateGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.state.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.state.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.state.get.post>[0]
      options?: Parameters<typeof client.v1.state.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StateGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.state.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.state.get.post>[0]
        options?: Parameters<typeof client.v1.state.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.state.get.post>[0]
            options?: Parameters<typeof client.v1.state.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.state.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WebBackendCheckUpdatesKey() {
  return ['v1', '/v1/web_backend/check_updates', 'POST'] as const
}

export function usePostV1WebBackendCheckUpdates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.web_backend.check_updates.post>[0]
      options?: Parameters<typeof client.v1.web_backend.check_updates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendCheckUpdatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.web_backend.check_updates.post>[0]
        options?: Parameters<typeof client.v1.web_backend.check_updates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.web_backend.check_updates.post>[0]
            options?: Parameters<typeof client.v1.web_backend.check_updates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.check_updates.post(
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

export function getPostV1WebBackendConnectionsCreateKey() {
  return ['v1', '/v1/web_backend/connections/create', 'POST'] as const
}

export function usePostV1WebBackendConnectionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.connections.create.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendConnectionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.connections.create.post>[0]
        options?: Parameters<typeof client.v1.web_backend.connections.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.connections.create.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.connections.create.post(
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

export function getPostV1WebBackendConnectionsGetKey() {
  return ['v1', '/v1/web_backend/connections/get', 'POST'] as const
}

export function usePostV1WebBackendConnectionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.connections.get.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendConnectionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.connections.get.post>[0]
        options?: Parameters<typeof client.v1.web_backend.connections.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.connections.get.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.connections.get.post(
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

export function getPostV1WebBackendConnectionsListKey() {
  return ['v1', '/v1/web_backend/connections/list', 'POST'] as const
}

export function usePostV1WebBackendConnectionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.connections.list.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendConnectionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.connections.list.post>[0]
        options?: Parameters<typeof client.v1.web_backend.connections.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.connections.list.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.connections.list.post(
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

export function getPostV1WebBackendConnectionsUpdateKey() {
  return ['v1', '/v1/web_backend/connections/update', 'POST'] as const
}

export function usePostV1WebBackendConnectionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.connections.update.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendConnectionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.connections.update.post>[0]
        options?: Parameters<typeof client.v1.web_backend.connections.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.connections.update.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.connections.update.post(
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

export function getPostV1WebBackendGeographiesListKey() {
  return ['v1', '/v1/web_backend/geographies/list', 'POST'] as const
}

export function usePostV1WebBackendGeographiesList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.geographies.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.geographies.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.web_backend.geographies.list.post>[0]
      options?: Parameters<typeof client.v1.web_backend.geographies.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendGeographiesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.geographies.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.web_backend.geographies.list.post>[0]
        options?: Parameters<typeof client.v1.web_backend.geographies.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.web_backend.geographies.list.post>[0]
            options?: Parameters<typeof client.v1.web_backend.geographies.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.geographies.list.post(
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

export function getPostV1WebBackendStateGetTypeKey() {
  return ['v1', '/v1/web_backend/state/get_type', 'POST'] as const
}

export function usePostV1WebBackendStateGetType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.state.get_type.post>[0]
      options?: Parameters<typeof client.v1.web_backend.state.get_type.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendStateGetTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.state.get_type.post>[0]
        options?: Parameters<typeof client.v1.web_backend.state.get_type.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.state.get_type.post>[0]
            options?: Parameters<typeof client.v1.web_backend.state.get_type.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.state.get_type.post(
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

export function getPostV1WebBackendWorkspaceStateKey() {
  return ['v1', '/v1/web_backend/workspace/state', 'POST'] as const
}

export function usePostV1WebBackendWorkspaceState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.workspace.state.post>[0]
      options?: Parameters<typeof client.v1.web_backend.workspace.state.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendWorkspaceStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.workspace.state.post>[0]
        options?: Parameters<typeof client.v1.web_backend.workspace.state.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.workspace.state.post>[0]
            options?: Parameters<typeof client.v1.web_backend.workspace.state.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.workspace.state.post(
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

export function getPostV1WorkspacesCreateKey() {
  return ['v1', '/v1/workspaces/create', 'POST'] as const
}

export function usePostV1WorkspacesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.create.post>[0]
      options?: Parameters<typeof client.v1.workspaces.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.create.post>[0]
        options?: Parameters<typeof client.v1.workspaces.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.create.post>[0]
            options?: Parameters<typeof client.v1.workspaces.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesDeleteKey() {
  return ['v1', '/v1/workspaces/delete', 'POST'] as const
}

export function usePostV1WorkspacesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.delete.post>[0]
      options?: Parameters<typeof client.v1.workspaces.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.delete.post>[0]
        options?: Parameters<typeof client.v1.workspaces.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.delete.post>[0]
            options?: Parameters<typeof client.v1.workspaces.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesGetKey() {
  return ['v1', '/v1/workspaces/get', 'POST'] as const
}

export function usePostV1WorkspacesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.workspaces.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesGetByConnectionIdKey() {
  return ['v1', '/v1/workspaces/get_by_connection_id', 'POST'] as const
}

export function usePostV1WorkspacesGetByConnectionId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetByConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get_by_connection_id.post(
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

export function getPostV1WorkspacesGetBySlugKey() {
  return ['v1', '/v1/workspaces/get_by_slug', 'POST'] as const
}

export function usePostV1WorkspacesGetBySlug<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get_by_slug.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_by_slug.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetBySlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get_by_slug.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get_by_slug.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get_by_slug.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_by_slug.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get_by_slug.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesListKey() {
  return ['v1', '/v1/workspaces/list', 'POST'] as const
}

export function usePostV1WorkspacesList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.workspaces.list.post>[0]
      options?: Parameters<typeof client.v1.workspaces.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.workspaces.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.workspaces.list.post>[0]
        options?: Parameters<typeof client.v1.workspaces.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.workspaces.list.post>[0]
            options?: Parameters<typeof client.v1.workspaces.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesTagFeedbackStatusAsDoneKey() {
  return ['v1', '/v1/workspaces/tag_feedback_status_as_done', 'POST'] as const
}

export function usePostV1WorkspacesTagFeedbackStatusAsDone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[0]
      options?: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesTagFeedbackStatusAsDoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[0]
        options?: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[0]
            options?: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.tag_feedback_status_as_done.post(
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

export function getPostV1WorkspacesUpdateKey() {
  return ['v1', '/v1/workspaces/update', 'POST'] as const
}

export function usePostV1WorkspacesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.update.post>[0]
      options?: Parameters<typeof client.v1.workspaces.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.update.post>[0]
        options?: Parameters<typeof client.v1.workspaces.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.update.post>[0]
            options?: Parameters<typeof client.v1.workspaces.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesUpdateNameKey() {
  return ['v1', '/v1/workspaces/update_name', 'POST'] as const
}

export function usePostV1WorkspacesUpdateName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.update_name.post>[0]
      options?: Parameters<typeof client.v1.workspaces.update_name.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesUpdateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.update_name.post>[0]
        options?: Parameters<typeof client.v1.workspaces.update_name.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.update_name.post>[0]
            options?: Parameters<typeof client.v1.workspaces.update_name.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.update_name.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
