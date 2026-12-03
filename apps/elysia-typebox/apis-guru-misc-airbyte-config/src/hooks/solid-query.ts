import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AttemptSaveStatsMutationKey() {
  return ['v1', '/v1/attempt/save_stats', 'POST'] as const
}

export function getPostV1AttemptSaveStatsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.attempt.save_stats.post>[0]
      options?: Parameters<typeof client.v1.attempt.save_stats.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AttemptSaveStatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.attempt.save_stats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1AttemptSaveStats<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.attempt.save_stats.post>[0]
            options?: Parameters<typeof client.v1.attempt.save_stats.post>[1]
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
    const mutationDefaults = getPostV1AttemptSaveStatsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1AttemptSaveSyncConfigMutationKey() {
  return ['v1', '/v1/attempt/save_sync_config', 'POST'] as const
}

export function getPostV1AttemptSaveSyncConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.attempt.save_sync_config.post>[0]
      options?: Parameters<typeof client.v1.attempt.save_sync_config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AttemptSaveSyncConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.attempt.save_sync_config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1AttemptSaveSyncConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.attempt.save_sync_config.post>[0]
            options?: Parameters<typeof client.v1.attempt.save_sync_config.post>[1]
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
    const mutationDefaults = getPostV1AttemptSaveSyncConfigMutationOptions<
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

export function getPostV1AttemptSetWorkflowInAttemptMutationKey() {
  return ['v1', '/v1/attempt/set_workflow_in_attempt', 'POST'] as const
}

export function getPostV1AttemptSetWorkflowInAttemptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.set_workflow_in_attempt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.attempt.set_workflow_in_attempt.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[0]
      options?: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AttemptSetWorkflowInAttemptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.attempt.set_workflow_in_attempt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1AttemptSetWorkflowInAttempt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.set_workflow_in_attempt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.attempt.set_workflow_in_attempt.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[0]
            options?: Parameters<typeof client.v1.attempt.set_workflow_in_attempt.post>[1]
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
    const mutationDefaults = getPostV1AttemptSetWorkflowInAttemptMutationOptions<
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

export function getPostV1ConnectionsCreateMutationKey() {
  return ['v1', '/v1/connections/create', 'POST'] as const
}

export function getPostV1ConnectionsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connections.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.create.post>[0]
      options?: Parameters<typeof client.v1.connections.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ConnectionsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.connections.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connections.create.post>[0]
            options?: Parameters<typeof client.v1.connections.create.post>[1]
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
    const mutationDefaults = getPostV1ConnectionsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ConnectionsDeleteMutationKey() {
  return ['v1', '/v1/connections/delete', 'POST'] as const
}

export function getPostV1ConnectionsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connections.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.delete.post>[0]
      options?: Parameters<typeof client.v1.connections.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ConnectionsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.connections.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connections.delete.post>[0]
            options?: Parameters<typeof client.v1.connections.delete.post>[1]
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
    const mutationDefaults = getPostV1ConnectionsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ConnectionsGetMutationKey() {
  return ['v1', '/v1/connections/get', 'POST'] as const
}

export function getPostV1ConnectionsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connections.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.get.post>[0]
      options?: Parameters<typeof client.v1.connections.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ConnectionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.connections.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connections.get.post>[0]
            options?: Parameters<typeof client.v1.connections.get.post>[1]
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
    const mutationDefaults = getPostV1ConnectionsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ConnectionsListMutationKey() {
  return ['v1', '/v1/connections/list', 'POST'] as const
}

export function getPostV1ConnectionsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connections.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.list.post>[0]
      options?: Parameters<typeof client.v1.connections.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ConnectionsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.connections.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connections.list.post>[0]
            options?: Parameters<typeof client.v1.connections.list.post>[1]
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
    const mutationDefaults = getPostV1ConnectionsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ConnectionsListAllMutationKey() {
  return ['v1', '/v1/connections/list_all', 'POST'] as const
}

export function getPostV1ConnectionsListAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.list_all.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.list_all.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.list_all.post>[0]
      options?: Parameters<typeof client.v1.connections.list_all.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsListAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.list_all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ConnectionsListAll<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.list_all.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.connections.list_all.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connections.list_all.post>[0]
            options?: Parameters<typeof client.v1.connections.list_all.post>[1]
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
    const mutationDefaults = getPostV1ConnectionsListAllMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ConnectionsResetMutationKey() {
  return ['v1', '/v1/connections/reset', 'POST'] as const
}

export function getPostV1ConnectionsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connections.reset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.reset.post>[0]
      options?: Parameters<typeof client.v1.connections.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ConnectionsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.connections.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connections.reset.post>[0]
            options?: Parameters<typeof client.v1.connections.reset.post>[1]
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
    const mutationDefaults = getPostV1ConnectionsResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ConnectionsSearchMutationKey() {
  return ['v1', '/v1/connections/search', 'POST'] as const
}

export function getPostV1ConnectionsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connections.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.search.post>[0]
      options?: Parameters<typeof client.v1.connections.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ConnectionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.connections.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connections.search.post>[0]
            options?: Parameters<typeof client.v1.connections.search.post>[1]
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
    const mutationDefaults = getPostV1ConnectionsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ConnectionsSyncMutationKey() {
  return ['v1', '/v1/connections/sync', 'POST'] as const
}

export function getPostV1ConnectionsSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connections.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.sync.post>[0]
      options?: Parameters<typeof client.v1.connections.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ConnectionsSync<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.connections.sync.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connections.sync.post>[0]
            options?: Parameters<typeof client.v1.connections.sync.post>[1]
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
    const mutationDefaults = getPostV1ConnectionsSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ConnectionsUpdateMutationKey() {
  return ['v1', '/v1/connections/update', 'POST'] as const
}

export function getPostV1ConnectionsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connections.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.update.post>[0]
      options?: Parameters<typeof client.v1.connections.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ConnectionsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.connections.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connections.update.post>[0]
            options?: Parameters<typeof client.v1.connections.update.post>[1]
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
    const mutationDefaults = getPostV1ConnectionsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DestinationDefinitionSpecificationsGetMutationKey() {
  return ['v1', '/v1/destination_definition_specifications/get', 'POST'] as const
}

export function getPostV1DestinationDefinitionSpecificationsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definition_specifications.get.post>[0]
      options?: Parameters<typeof client.v1.destination_definition_specifications.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionSpecificationsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definition_specifications.get.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionSpecificationsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definition_specifications.get.post>[0]
            options?: Parameters<typeof client.v1.destination_definition_specifications.get.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionSpecificationsGetMutationOptions<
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

export function getPostV1DestinationDefinitionsCreateCustomMutationKey() {
  return ['v1', '/v1/destination_definitions/create_custom', 'POST'] as const
}

export function getPostV1DestinationDefinitionsCreateCustomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definitions.create_custom.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.create_custom.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsCreateCustomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.create_custom.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsCreateCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definitions.create_custom.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.create_custom.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsCreateCustomMutationOptions<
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

export function getPostV1DestinationDefinitionsDeleteMutationKey() {
  return ['v1', '/v1/destination_definitions/delete', 'POST'] as const
}

export function getPostV1DestinationDefinitionsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definitions.delete.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definitions.delete.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.delete.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsDeleteMutationOptions<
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

export function getPostV1DestinationDefinitionsGetMutationKey() {
  return ['v1', '/v1/destination_definitions/get', 'POST'] as const
}

export function getPostV1DestinationDefinitionsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definitions.get.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definitions.get.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.get.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsGetMutationOptions<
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

export function getPostV1DestinationDefinitionsGetForWorkspaceMutationKey() {
  return ['v1', '/v1/destination_definitions/get_for_workspace', 'POST'] as const
}

export function getPostV1DestinationDefinitionsGetForWorkspaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsGetForWorkspaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.get_for_workspace.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsGetForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsGetForWorkspaceMutationOptions<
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

export function getPostV1DestinationDefinitionsGrantDefinitionMutationKey() {
  return ['v1', '/v1/destination_definitions/grant_definition', 'POST'] as const
}

export function getPostV1DestinationDefinitionsGrantDefinitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsGrantDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.grant_definition.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsGrantDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsGrantDefinitionMutationOptions<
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

export function getPostV1DestinationDefinitionsListMutationKey() {
  return ['v1', '/v1/destination_definitions/list', 'POST'] as const
}

export function getPostV1DestinationDefinitionsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.destination_definitions.list.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.destination_definitions.list.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.list.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsListMutationOptions<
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

export function getPostV1DestinationDefinitionsListForWorkspaceMutationKey() {
  return ['v1', '/v1/destination_definitions/list_for_workspace', 'POST'] as const
}

export function getPostV1DestinationDefinitionsListForWorkspaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsListForWorkspaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.list_for_workspace.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsListForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[0]
            options?: Parameters<
              typeof client.v1.destination_definitions.list_for_workspace.post
            >[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsListForWorkspaceMutationOptions<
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

export function getPostV1DestinationDefinitionsListLatestMutationKey() {
  return ['v1', '/v1/destination_definitions/list_latest', 'POST'] as const
}

export function getPostV1DestinationDefinitionsListLatestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsListLatestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.list_latest.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsListLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsListLatestMutationOptions<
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

export function getPostV1DestinationDefinitionsListPrivateMutationKey() {
  return ['v1', '/v1/destination_definitions/list_private', 'POST'] as const
}

export function getPostV1DestinationDefinitionsListPrivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definitions.list_private.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list_private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsListPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.list_private.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsListPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definitions.list_private.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.list_private.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsListPrivateMutationOptions<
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

export function getPostV1DestinationDefinitionsRevokeDefinitionMutationKey() {
  return ['v1', '/v1/destination_definitions/revoke_definition', 'POST'] as const
}

export function getPostV1DestinationDefinitionsRevokeDefinitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsRevokeDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.revoke_definition.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsRevokeDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsRevokeDefinitionMutationOptions<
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

export function getPostV1DestinationDefinitionsUpdateMutationKey() {
  return ['v1', '/v1/destination_definitions/update', 'POST'] as const
}

export function getPostV1DestinationDefinitionsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_definitions.update.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationDefinitionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_definitions.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationDefinitionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_definitions.update.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.update.post>[1]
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
    const mutationDefaults = getPostV1DestinationDefinitionsUpdateMutationOptions<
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

export function getPostV1DestinationOauthsCompleteOauthMutationKey() {
  return ['v1', '/v1/destination_oauths/complete_oauth', 'POST'] as const
}

export function getPostV1DestinationOauthsCompleteOauthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[0]
      options?: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationOauthsCompleteOauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_oauths.complete_oauth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationOauthsCompleteOauth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[0]
            options?: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[1]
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
    const mutationDefaults = getPostV1DestinationOauthsCompleteOauthMutationOptions<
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

export function getPostV1DestinationOauthsGetConsentUrlMutationKey() {
  return ['v1', '/v1/destination_oauths/get_consent_url', 'POST'] as const
}

export function getPostV1DestinationOauthsGetConsentUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[0]
      options?: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationOauthsGetConsentUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_oauths.get_consent_url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationOauthsGetConsentUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[0]
            options?: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[1]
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
    const mutationDefaults = getPostV1DestinationOauthsGetConsentUrlMutationOptions<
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

export function getPostV1DestinationOauthsOauthParamsCreateMutationKey() {
  return ['v1', '/v1/destination_oauths/oauth_params/create', 'POST'] as const
}

export function getPostV1DestinationOauthsOauthParamsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[0]
      options?: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationOauthsOauthParamsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destination_oauths.oauth_params.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationOauthsOauthParamsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[0]
            options?: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[1]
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
    const mutationDefaults = getPostV1DestinationOauthsOauthParamsCreateMutationOptions<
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

export function getPostV1DestinationsCheckConnectionMutationKey() {
  return ['v1', '/v1/destinations/check_connection', 'POST'] as const
}

export function getPostV1DestinationsCheckConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destinations.check_connection.post>[0]
      options?: Parameters<typeof client.v1.destinations.check_connection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationsCheckConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destinations.check_connection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationsCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destinations.check_connection.post>[0]
            options?: Parameters<typeof client.v1.destinations.check_connection.post>[1]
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
    const mutationDefaults = getPostV1DestinationsCheckConnectionMutationOptions<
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

export function getPostV1DestinationsCheckConnectionForUpdateMutationKey() {
  return ['v1', '/v1/destinations/check_connection_for_update', 'POST'] as const
}

export function getPostV1DestinationsCheckConnectionForUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[0]
      options?: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationsCheckConnectionForUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destinations.check_connection_for_update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationsCheckConnectionForUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[0]
            options?: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[1]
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
    const mutationDefaults = getPostV1DestinationsCheckConnectionForUpdateMutationOptions<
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

export function getPostV1DestinationsCloneMutationKey() {
  return ['v1', '/v1/destinations/clone', 'POST'] as const
}

export function getPostV1DestinationsCloneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.clone.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.destinations.clone.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destinations.clone.post>[0]
      options?: Parameters<typeof client.v1.destinations.clone.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationsCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destinations.clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationsClone<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.clone.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destinations.clone.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destinations.clone.post>[0]
            options?: Parameters<typeof client.v1.destinations.clone.post>[1]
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
    const mutationDefaults = getPostV1DestinationsCloneMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DestinationsCreateMutationKey() {
  return ['v1', '/v1/destinations/create', 'POST'] as const
}

export function getPostV1DestinationsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destinations.create.post>[0]
      options?: Parameters<typeof client.v1.destinations.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destinations.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destinations.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destinations.create.post>[0]
            options?: Parameters<typeof client.v1.destinations.create.post>[1]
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
    const mutationDefaults = getPostV1DestinationsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DestinationsDeleteMutationKey() {
  return ['v1', '/v1/destinations/delete', 'POST'] as const
}

export function getPostV1DestinationsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destinations.delete.post>[0]
      options?: Parameters<typeof client.v1.destinations.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destinations.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destinations.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destinations.delete.post>[0]
            options?: Parameters<typeof client.v1.destinations.delete.post>[1]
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
    const mutationDefaults = getPostV1DestinationsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DestinationsGetMutationKey() {
  return ['v1', '/v1/destinations/get', 'POST'] as const
}

export function getPostV1DestinationsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.destinations.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destinations.get.post>[0]
      options?: Parameters<typeof client.v1.destinations.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destinations.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destinations.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destinations.get.post>[0]
            options?: Parameters<typeof client.v1.destinations.get.post>[1]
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
    const mutationDefaults = getPostV1DestinationsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DestinationsListMutationKey() {
  return ['v1', '/v1/destinations/list', 'POST'] as const
}

export function getPostV1DestinationsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.destinations.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destinations.list.post>[0]
      options?: Parameters<typeof client.v1.destinations.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destinations.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destinations.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destinations.list.post>[0]
            options?: Parameters<typeof client.v1.destinations.list.post>[1]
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
    const mutationDefaults = getPostV1DestinationsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DestinationsSearchMutationKey() {
  return ['v1', '/v1/destinations/search', 'POST'] as const
}

export function getPostV1DestinationsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destinations.search.post>[0]
      options?: Parameters<typeof client.v1.destinations.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destinations.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destinations.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destinations.search.post>[0]
            options?: Parameters<typeof client.v1.destinations.search.post>[1]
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
    const mutationDefaults = getPostV1DestinationsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DestinationsUpdateMutationKey() {
  return ['v1', '/v1/destinations/update', 'POST'] as const
}

export function getPostV1DestinationsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.destinations.update.post>[0]
      options?: Parameters<typeof client.v1.destinations.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DestinationsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.destinations.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DestinationsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.destinations.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.destinations.update.post>[0]
            options?: Parameters<typeof client.v1.destinations.update.post>[1]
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
    const mutationDefaults = getPostV1DestinationsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1HealthQueryKey() {
  return ['v1', '/v1/health'] as const
}

export function getV1HealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1HealthQueryKey>
  >({
    queryKey: getV1HealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Health<
  TData = Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1HealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1HealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1JobsCancelMutationKey() {
  return ['v1', '/v1/jobs/cancel', 'POST'] as const
}

export function getPostV1JobsCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.cancel.post>[0]
      options?: Parameters<typeof client.v1.jobs.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1JobsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.cancel.post>[0]
            options?: Parameters<typeof client.v1.jobs.cancel.post>[1]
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
    const mutationDefaults = getPostV1JobsCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1JobsGetMutationKey() {
  return ['v1', '/v1/jobs/get', 'POST'] as const
}

export function getPostV1JobsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.get.post>[0]
      options?: Parameters<typeof client.v1.jobs.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1JobsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.jobs.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.get.post>[0]
            options?: Parameters<typeof client.v1.jobs.get.post>[1]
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
    const mutationDefaults = getPostV1JobsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1JobsGetDebugInfoMutationKey() {
  return ['v1', '/v1/jobs/get_debug_info', 'POST'] as const
}

export function getPostV1JobsGetDebugInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.get_debug_info.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_debug_info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsGetDebugInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.get_debug_info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1JobsGetDebugInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.get_debug_info.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_debug_info.post>[1]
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
    const mutationDefaults = getPostV1JobsGetDebugInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1JobsGetLastReplicationJobMutationKey() {
  return ['v1', '/v1/jobs/get_last_replication_job', 'POST'] as const
}

export function getPostV1JobsGetLastReplicationJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsGetLastReplicationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.get_last_replication_job.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1JobsGetLastReplicationJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[1]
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
    const mutationDefaults = getPostV1JobsGetLastReplicationJobMutationOptions<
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

export function getPostV1JobsGetLightMutationKey() {
  return ['v1', '/v1/jobs/get_light', 'POST'] as const
}

export function getPostV1JobsGetLightMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.get_light.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_light.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsGetLightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.get_light.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1JobsGetLight<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.get_light.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_light.post>[1]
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
    const mutationDefaults = getPostV1JobsGetLightMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1JobsGetNormalizationStatusMutationKey() {
  return ['v1', '/v1/jobs/get_normalization_status', 'POST'] as const
}

export function getPostV1JobsGetNormalizationStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.get_normalization_status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_normalization_status.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.get_normalization_status.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_normalization_status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsGetNormalizationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.get_normalization_status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1JobsGetNormalizationStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.get_normalization_status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.jobs.get_normalization_status.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.get_normalization_status.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_normalization_status.post>[1]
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
    const mutationDefaults = getPostV1JobsGetNormalizationStatusMutationOptions<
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

export function getPostV1JobsListMutationKey() {
  return ['v1', '/v1/jobs/list', 'POST'] as const
}

export function getPostV1JobsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.list.post>[0]
      options?: Parameters<typeof client.v1.jobs.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1JobsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.jobs.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.list.post>[0]
            options?: Parameters<typeof client.v1.jobs.list.post>[1]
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
    const mutationDefaults = getPostV1JobsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1LogsGetMutationKey() {
  return ['v1', '/v1/logs/get', 'POST'] as const
}

export function getPostV1LogsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.logs.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.logs.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.logs.get.post>[0]
      options?: Parameters<typeof client.v1.logs.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LogsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.logs.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1LogsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.logs.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.logs.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.logs.get.post>[0]
            options?: Parameters<typeof client.v1.logs.get.post>[1]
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
    const mutationDefaults = getPostV1LogsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1NotificationsTryMutationKey() {
  return ['v1', '/v1/notifications/try', 'POST'] as const
}

export function getPostV1NotificationsTryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notifications.try.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.notifications.try.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.notifications.try.post>[0]
      options?: Parameters<typeof client.v1.notifications.try.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NotificationsTryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.notifications.try.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1NotificationsTry<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notifications.try.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.notifications.try.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.notifications.try.post>[0]
            options?: Parameters<typeof client.v1.notifications.try.post>[1]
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
    const mutationDefaults = getPostV1NotificationsTryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1OpenapiQueryKey() {
  return ['v1', '/v1/openapi'] as const
}

export function getV1OpenapiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.openapi.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.openapi.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OpenapiQueryKey>
  >({
    queryKey: getV1OpenapiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.openapi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Openapi<
  TData = Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.openapi.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1OpenapiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.openapi.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1OpenapiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1OperationsCheckMutationKey() {
  return ['v1', '/v1/operations/check', 'POST'] as const
}

export function getPostV1OperationsCheckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.operations.check.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.operations.check.post>[0]
      options?: Parameters<typeof client.v1.operations.check.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OperationsCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.operations.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1OperationsCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.operations.check.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.operations.check.post>[0]
            options?: Parameters<typeof client.v1.operations.check.post>[1]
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
    const mutationDefaults = getPostV1OperationsCheckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1OperationsCreateMutationKey() {
  return ['v1', '/v1/operations/create', 'POST'] as const
}

export function getPostV1OperationsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.operations.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.operations.create.post>[0]
      options?: Parameters<typeof client.v1.operations.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OperationsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.operations.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1OperationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.operations.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.operations.create.post>[0]
            options?: Parameters<typeof client.v1.operations.create.post>[1]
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
    const mutationDefaults = getPostV1OperationsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1OperationsDeleteMutationKey() {
  return ['v1', '/v1/operations/delete', 'POST'] as const
}

export function getPostV1OperationsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.operations.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.operations.delete.post>[0]
      options?: Parameters<typeof client.v1.operations.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OperationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.operations.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1OperationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.operations.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.operations.delete.post>[0]
            options?: Parameters<typeof client.v1.operations.delete.post>[1]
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
    const mutationDefaults = getPostV1OperationsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1OperationsGetMutationKey() {
  return ['v1', '/v1/operations/get', 'POST'] as const
}

export function getPostV1OperationsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.operations.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.operations.get.post>[0]
      options?: Parameters<typeof client.v1.operations.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OperationsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.operations.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1OperationsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.operations.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.operations.get.post>[0]
            options?: Parameters<typeof client.v1.operations.get.post>[1]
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
    const mutationDefaults = getPostV1OperationsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1OperationsListMutationKey() {
  return ['v1', '/v1/operations/list', 'POST'] as const
}

export function getPostV1OperationsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.operations.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.operations.list.post>[0]
      options?: Parameters<typeof client.v1.operations.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OperationsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.operations.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1OperationsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.operations.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.operations.list.post>[0]
            options?: Parameters<typeof client.v1.operations.list.post>[1]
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
    const mutationDefaults = getPostV1OperationsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1OperationsUpdateMutationKey() {
  return ['v1', '/v1/operations/update', 'POST'] as const
}

export function getPostV1OperationsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.operations.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.operations.update.post>[0]
      options?: Parameters<typeof client.v1.operations.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OperationsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.operations.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1OperationsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.operations.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.operations.update.post>[0]
            options?: Parameters<typeof client.v1.operations.update.post>[1]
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
    const mutationDefaults = getPostV1OperationsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SchedulerDestinationsCheckConnectionMutationKey() {
  return ['v1', '/v1/scheduler/destinations/check_connection', 'POST'] as const
}

export function getPostV1SchedulerDestinationsCheckConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[0]
      options?: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SchedulerDestinationsCheckConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.scheduler.destinations.check_connection.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SchedulerDestinationsCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[0]
            options?: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[1]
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
    const mutationDefaults = getPostV1SchedulerDestinationsCheckConnectionMutationOptions<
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

export function getPostV1SchedulerSourcesCheckConnectionMutationKey() {
  return ['v1', '/v1/scheduler/sources/check_connection', 'POST'] as const
}

export function getPostV1SchedulerSourcesCheckConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[0]
      options?: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SchedulerSourcesCheckConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.scheduler.sources.check_connection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SchedulerSourcesCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[0]
            options?: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[1]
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
    const mutationDefaults = getPostV1SchedulerSourcesCheckConnectionMutationOptions<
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

export function getPostV1SchedulerSourcesDiscoverSchemaMutationKey() {
  return ['v1', '/v1/scheduler/sources/discover_schema', 'POST'] as const
}

export function getPostV1SchedulerSourcesDiscoverSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[0]
      options?: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SchedulerSourcesDiscoverSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.scheduler.sources.discover_schema.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SchedulerSourcesDiscoverSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[0]
            options?: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[1]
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
    const mutationDefaults = getPostV1SchedulerSourcesDiscoverSchemaMutationOptions<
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

export function getPostV1SourceDefinitionSpecificationsGetMutationKey() {
  return ['v1', '/v1/source_definition_specifications/get', 'POST'] as const
}

export function getPostV1SourceDefinitionSpecificationsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definition_specifications.get.post>[0]
      options?: Parameters<typeof client.v1.source_definition_specifications.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionSpecificationsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definition_specifications.get.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionSpecificationsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definition_specifications.get.post>[0]
            options?: Parameters<typeof client.v1.source_definition_specifications.get.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionSpecificationsGetMutationOptions<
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

export function getPostV1SourceDefinitionsCreateCustomMutationKey() {
  return ['v1', '/v1/source_definitions/create_custom', 'POST'] as const
}

export function getPostV1SourceDefinitionsCreateCustomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definitions.create_custom.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.create_custom.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsCreateCustomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.create_custom.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsCreateCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definitions.create_custom.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.create_custom.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsCreateCustomMutationOptions<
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

export function getPostV1SourceDefinitionsDeleteMutationKey() {
  return ['v1', '/v1/source_definitions/delete', 'POST'] as const
}

export function getPostV1SourceDefinitionsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definitions.delete.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definitions.delete.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.delete.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsDeleteMutationOptions<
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

export function getPostV1SourceDefinitionsGetMutationKey() {
  return ['v1', '/v1/source_definitions/get', 'POST'] as const
}

export function getPostV1SourceDefinitionsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definitions.get.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definitions.get.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.get.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SourceDefinitionsGetForWorkspaceMutationKey() {
  return ['v1', '/v1/source_definitions/get_for_workspace', 'POST'] as const
}

export function getPostV1SourceDefinitionsGetForWorkspaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsGetForWorkspaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.get_for_workspace.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsGetForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsGetForWorkspaceMutationOptions<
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

export function getPostV1SourceDefinitionsGrantDefinitionMutationKey() {
  return ['v1', '/v1/source_definitions/grant_definition', 'POST'] as const
}

export function getPostV1SourceDefinitionsGrantDefinitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definitions.grant_definition.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.grant_definition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsGrantDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.grant_definition.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsGrantDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definitions.grant_definition.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.grant_definition.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsGrantDefinitionMutationOptions<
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

export function getPostV1SourceDefinitionsListMutationKey() {
  return ['v1', '/v1/source_definitions/list', 'POST'] as const
}

export function getPostV1SourceDefinitionsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.source_definitions.list.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.source_definitions.list.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsListMutationOptions<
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

export function getPostV1SourceDefinitionsListForWorkspaceMutationKey() {
  return ['v1', '/v1/source_definitions/list_for_workspace', 'POST'] as const
}

export function getPostV1SourceDefinitionsListForWorkspaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsListForWorkspaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.list_for_workspace.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsListForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsListForWorkspaceMutationOptions<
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

export function getPostV1SourceDefinitionsListLatestMutationKey() {
  return ['v1', '/v1/source_definitions/list_latest', 'POST'] as const
}

export function getPostV1SourceDefinitionsListLatestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.source_definitions.list_latest.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_latest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsListLatestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.list_latest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsListLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.source_definitions.list_latest.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list_latest.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsListLatestMutationOptions<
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

export function getPostV1SourceDefinitionsListPrivateMutationKey() {
  return ['v1', '/v1/source_definitions/list_private', 'POST'] as const
}

export function getPostV1SourceDefinitionsListPrivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definitions.list_private.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsListPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.list_private.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsListPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definitions.list_private.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list_private.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsListPrivateMutationOptions<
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

export function getPostV1SourceDefinitionsRevokeDefinitionMutationKey() {
  return ['v1', '/v1/source_definitions/revoke_definition', 'POST'] as const
}

export function getPostV1SourceDefinitionsRevokeDefinitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsRevokeDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.revoke_definition.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsRevokeDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsRevokeDefinitionMutationOptions<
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

export function getPostV1SourceDefinitionsUpdateMutationKey() {
  return ['v1', '/v1/source_definitions/update', 'POST'] as const
}

export function getPostV1SourceDefinitionsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_definitions.update.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceDefinitionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_definitions.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceDefinitionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_definitions.update.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.update.post>[1]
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
    const mutationDefaults = getPostV1SourceDefinitionsUpdateMutationOptions<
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

export function getPostV1SourceOauthsCompleteOauthMutationKey() {
  return ['v1', '/v1/source_oauths/complete_oauth', 'POST'] as const
}

export function getPostV1SourceOauthsCompleteOauthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceOauthsCompleteOauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_oauths.complete_oauth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceOauthsCompleteOauth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[1]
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
    const mutationDefaults = getPostV1SourceOauthsCompleteOauthMutationOptions<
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

export function getPostV1SourceOauthsGetConsentUrlMutationKey() {
  return ['v1', '/v1/source_oauths/get_consent_url', 'POST'] as const
}

export function getPostV1SourceOauthsGetConsentUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceOauthsGetConsentUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_oauths.get_consent_url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceOauthsGetConsentUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[1]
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
    const mutationDefaults = getPostV1SourceOauthsGetConsentUrlMutationOptions<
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

export function getPostV1SourceOauthsOauthParamsCreateMutationKey() {
  return ['v1', '/v1/source_oauths/oauth_params/create', 'POST'] as const
}

export function getPostV1SourceOauthsOauthParamsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceOauthsOauthParamsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.source_oauths.oauth_params.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourceOauthsOauthParamsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[1]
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
    const mutationDefaults = getPostV1SourceOauthsOauthParamsCreateMutationOptions<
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

export function getPostV1SourcesCheckConnectionMutationKey() {
  return ['v1', '/v1/sources/check_connection', 'POST'] as const
}

export function getPostV1SourcesCheckConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.check_connection.post>[0]
      options?: Parameters<typeof client.v1.sources.check_connection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesCheckConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.check_connection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.check_connection.post>[0]
            options?: Parameters<typeof client.v1.sources.check_connection.post>[1]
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
    const mutationDefaults = getPostV1SourcesCheckConnectionMutationOptions<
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

export function getPostV1SourcesCheckConnectionForUpdateMutationKey() {
  return ['v1', '/v1/sources/check_connection_for_update', 'POST'] as const
}

export function getPostV1SourcesCheckConnectionForUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.check_connection_for_update.post>[0]
      options?: Parameters<typeof client.v1.sources.check_connection_for_update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesCheckConnectionForUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.check_connection_for_update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesCheckConnectionForUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.check_connection_for_update.post>[0]
            options?: Parameters<typeof client.v1.sources.check_connection_for_update.post>[1]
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
    const mutationDefaults = getPostV1SourcesCheckConnectionForUpdateMutationOptions<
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

export function getPostV1SourcesCloneMutationKey() {
  return ['v1', '/v1/sources/clone', 'POST'] as const
}

export function getPostV1SourcesCloneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.clone.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sources.clone.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.clone.post>[0]
      options?: Parameters<typeof client.v1.sources.clone.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesClone<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.clone.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.clone.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.clone.post>[0]
            options?: Parameters<typeof client.v1.sources.clone.post>[1]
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
    const mutationDefaults = getPostV1SourcesCloneMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SourcesCreateMutationKey() {
  return ['v1', '/v1/sources/create', 'POST'] as const
}

export function getPostV1SourcesCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sources.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.create.post>[0]
      options?: Parameters<typeof client.v1.sources.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.create.post>[0]
            options?: Parameters<typeof client.v1.sources.create.post>[1]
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
    const mutationDefaults = getPostV1SourcesCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SourcesDeleteMutationKey() {
  return ['v1', '/v1/sources/delete', 'POST'] as const
}

export function getPostV1SourcesDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sources.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.delete.post>[0]
      options?: Parameters<typeof client.v1.sources.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.delete.post>[0]
            options?: Parameters<typeof client.v1.sources.delete.post>[1]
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
    const mutationDefaults = getPostV1SourcesDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SourcesDiscoverSchemaMutationKey() {
  return ['v1', '/v1/sources/discover_schema', 'POST'] as const
}

export function getPostV1SourcesDiscoverSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.discover_schema.post>[0]
      options?: Parameters<typeof client.v1.sources.discover_schema.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesDiscoverSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.discover_schema.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesDiscoverSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.discover_schema.post>[0]
            options?: Parameters<typeof client.v1.sources.discover_schema.post>[1]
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
    const mutationDefaults = getPostV1SourcesDiscoverSchemaMutationOptions<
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

export function getPostV1SourcesGetMutationKey() {
  return ['v1', '/v1/sources/get', 'POST'] as const
}

export function getPostV1SourcesGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sources.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.get.post>[0]
      options?: Parameters<typeof client.v1.sources.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.sources.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.get.post>[0]
            options?: Parameters<typeof client.v1.sources.get.post>[1]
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
    const mutationDefaults = getPostV1SourcesGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SourcesListMutationKey() {
  return ['v1', '/v1/sources/list', 'POST'] as const
}

export function getPostV1SourcesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sources.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.list.post>[0]
      options?: Parameters<typeof client.v1.sources.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.sources.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.list.post>[0]
            options?: Parameters<typeof client.v1.sources.list.post>[1]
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
    const mutationDefaults = getPostV1SourcesListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SourcesMostRecentSourceActorCatalogMutationKey() {
  return ['v1', '/v1/sources/most_recent_source_actor_catalog', 'POST'] as const
}

export function getPostV1SourcesMostRecentSourceActorCatalogMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[0]
      options?: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesMostRecentSourceActorCatalogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.most_recent_source_actor_catalog.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesMostRecentSourceActorCatalog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[0]
            options?: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[1]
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
    const mutationDefaults = getPostV1SourcesMostRecentSourceActorCatalogMutationOptions<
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

export function getPostV1SourcesSearchMutationKey() {
  return ['v1', '/v1/sources/search', 'POST'] as const
}

export function getPostV1SourcesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sources.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.search.post>[0]
      options?: Parameters<typeof client.v1.sources.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.search.post>[0]
            options?: Parameters<typeof client.v1.sources.search.post>[1]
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
    const mutationDefaults = getPostV1SourcesSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SourcesUpdateMutationKey() {
  return ['v1', '/v1/sources/update', 'POST'] as const
}

export function getPostV1SourcesUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sources.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.update.post>[0]
      options?: Parameters<typeof client.v1.sources.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.update.post>[0]
            options?: Parameters<typeof client.v1.sources.update.post>[1]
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
    const mutationDefaults = getPostV1SourcesUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1SourcesWriteDiscoverCatalogResultMutationKey() {
  return ['v1', '/v1/sources/write_discover_catalog_result', 'POST'] as const
}

export function getPostV1SourcesWriteDiscoverCatalogResultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[0]
      options?: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesWriteDiscoverCatalogResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources.write_discover_catalog_result.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1SourcesWriteDiscoverCatalogResult<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[0]
            options?: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[1]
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
    const mutationDefaults = getPostV1SourcesWriteDiscoverCatalogResultMutationOptions<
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

export function getPostV1StateCreateOrUpdateMutationKey() {
  return ['v1', '/v1/state/create_or_update', 'POST'] as const
}

export function getPostV1StateCreateOrUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.state.create_or_update.post>[0]
      options?: Parameters<typeof client.v1.state.create_or_update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1StateCreateOrUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.state.create_or_update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1StateCreateOrUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.state.create_or_update.post>[0]
            options?: Parameters<typeof client.v1.state.create_or_update.post>[1]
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
    const mutationDefaults = getPostV1StateCreateOrUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1StateGetMutationKey() {
  return ['v1', '/v1/state/get', 'POST'] as const
}

export function getPostV1StateGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.state.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.state.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.state.get.post>[0]
      options?: Parameters<typeof client.v1.state.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1StateGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.state.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1StateGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.state.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.state.get.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.state.get.post>[0]
            options?: Parameters<typeof client.v1.state.get.post>[1]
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
    const mutationDefaults = getPostV1StateGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1WebBackendCheckUpdatesMutationKey() {
  return ['v1', '/v1/web_backend/check_updates', 'POST'] as const
}

export function getPostV1WebBackendCheckUpdatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.web_backend.check_updates.post>[0]
      options?: Parameters<typeof client.v1.web_backend.check_updates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebBackendCheckUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.web_backend.check_updates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WebBackendCheckUpdates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.web_backend.check_updates.post>[0]
            options?: Parameters<typeof client.v1.web_backend.check_updates.post>[1]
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
    const mutationDefaults = getPostV1WebBackendCheckUpdatesMutationOptions<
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

export function getPostV1WebBackendConnectionsCreateMutationKey() {
  return ['v1', '/v1/web_backend/connections/create', 'POST'] as const
}

export function getPostV1WebBackendConnectionsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.web_backend.connections.create.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebBackendConnectionsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.web_backend.connections.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WebBackendConnectionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.web_backend.connections.create.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.create.post>[1]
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
    const mutationDefaults = getPostV1WebBackendConnectionsCreateMutationOptions<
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

export function getPostV1WebBackendConnectionsGetMutationKey() {
  return ['v1', '/v1/web_backend/connections/get', 'POST'] as const
}

export function getPostV1WebBackendConnectionsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.web_backend.connections.get.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebBackendConnectionsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.web_backend.connections.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WebBackendConnectionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.web_backend.connections.get.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.get.post>[1]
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
    const mutationDefaults = getPostV1WebBackendConnectionsGetMutationOptions<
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

export function getPostV1WebBackendConnectionsListMutationKey() {
  return ['v1', '/v1/web_backend/connections/list', 'POST'] as const
}

export function getPostV1WebBackendConnectionsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.web_backend.connections.list.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebBackendConnectionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.web_backend.connections.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WebBackendConnectionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.web_backend.connections.list.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.list.post>[1]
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
    const mutationDefaults = getPostV1WebBackendConnectionsListMutationOptions<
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

export function getPostV1WebBackendConnectionsUpdateMutationKey() {
  return ['v1', '/v1/web_backend/connections/update', 'POST'] as const
}

export function getPostV1WebBackendConnectionsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.web_backend.connections.update.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebBackendConnectionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.web_backend.connections.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WebBackendConnectionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.web_backend.connections.update.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.update.post>[1]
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
    const mutationDefaults = getPostV1WebBackendConnectionsUpdateMutationOptions<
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

export function getPostV1WebBackendGeographiesListMutationKey() {
  return ['v1', '/v1/web_backend/geographies/list', 'POST'] as const
}

export function getPostV1WebBackendGeographiesListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.geographies.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.geographies.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.web_backend.geographies.list.post>[0]
      options?: Parameters<typeof client.v1.web_backend.geographies.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebBackendGeographiesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.web_backend.geographies.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WebBackendGeographiesList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.geographies.list.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.web_backend.geographies.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.web_backend.geographies.list.post>[0]
            options?: Parameters<typeof client.v1.web_backend.geographies.list.post>[1]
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
    const mutationDefaults = getPostV1WebBackendGeographiesListMutationOptions<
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

export function getPostV1WebBackendStateGetTypeMutationKey() {
  return ['v1', '/v1/web_backend/state/get_type', 'POST'] as const
}

export function getPostV1WebBackendStateGetTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.web_backend.state.get_type.post>[0]
      options?: Parameters<typeof client.v1.web_backend.state.get_type.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebBackendStateGetTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.web_backend.state.get_type.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WebBackendStateGetType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.web_backend.state.get_type.post>[0]
            options?: Parameters<typeof client.v1.web_backend.state.get_type.post>[1]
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
    const mutationDefaults = getPostV1WebBackendStateGetTypeMutationOptions<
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

export function getPostV1WebBackendWorkspaceStateMutationKey() {
  return ['v1', '/v1/web_backend/workspace/state', 'POST'] as const
}

export function getPostV1WebBackendWorkspaceStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.web_backend.workspace.state.post>[0]
      options?: Parameters<typeof client.v1.web_backend.workspace.state.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebBackendWorkspaceStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.web_backend.workspace.state.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WebBackendWorkspaceState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.web_backend.workspace.state.post>[0]
            options?: Parameters<typeof client.v1.web_backend.workspace.state.post>[1]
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
    const mutationDefaults = getPostV1WebBackendWorkspaceStateMutationOptions<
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

export function getPostV1WorkspacesCreateMutationKey() {
  return ['v1', '/v1/workspaces/create', 'POST'] as const
}

export function getPostV1WorkspacesCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workspaces.create.post>[0]
      options?: Parameters<typeof client.v1.workspaces.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WorkspacesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workspaces.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.workspaces.create.post>[0]
            options?: Parameters<typeof client.v1.workspaces.create.post>[1]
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
    const mutationDefaults = getPostV1WorkspacesCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1WorkspacesDeleteMutationKey() {
  return ['v1', '/v1/workspaces/delete', 'POST'] as const
}

export function getPostV1WorkspacesDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workspaces.delete.post>[0]
      options?: Parameters<typeof client.v1.workspaces.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WorkspacesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.workspaces.delete.post>[0]
            options?: Parameters<typeof client.v1.workspaces.delete.post>[1]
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
    const mutationDefaults = getPostV1WorkspacesDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1WorkspacesGetMutationKey() {
  return ['v1', '/v1/workspaces/get', 'POST'] as const
}

export function getPostV1WorkspacesGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workspaces.get.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WorkspacesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workspaces.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.workspaces.get.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get.post>[1]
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
    const mutationDefaults = getPostV1WorkspacesGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1WorkspacesGetByConnectionIdMutationKey() {
  return ['v1', '/v1/workspaces/get_by_connection_id', 'POST'] as const
}

export function getPostV1WorkspacesGetByConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesGetByConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.get_by_connection_id.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WorkspacesGetByConnectionId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[1]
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
    const mutationDefaults = getPostV1WorkspacesGetByConnectionIdMutationOptions<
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

export function getPostV1WorkspacesGetBySlugMutationKey() {
  return ['v1', '/v1/workspaces/get_by_slug', 'POST'] as const
}

export function getPostV1WorkspacesGetBySlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workspaces.get_by_slug.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_by_slug.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesGetBySlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.get_by_slug.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WorkspacesGetBySlug<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.workspaces.get_by_slug.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_by_slug.post>[1]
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
    const mutationDefaults = getPostV1WorkspacesGetBySlugMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1WorkspacesListMutationKey() {
  return ['v1', '/v1/workspaces/list', 'POST'] as const
}

export function getPostV1WorkspacesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.list.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.workspaces.list.post>[0]
      options?: Parameters<typeof client.v1.workspaces.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WorkspacesList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workspaces.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.workspaces.list.post>[0]
            options?: Parameters<typeof client.v1.workspaces.list.post>[1]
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
    const mutationDefaults = getPostV1WorkspacesListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1WorkspacesTagFeedbackStatusAsDoneMutationKey() {
  return ['v1', '/v1/workspaces/tag_feedback_status_as_done', 'POST'] as const
}

export function getPostV1WorkspacesTagFeedbackStatusAsDoneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[0]
      options?: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesTagFeedbackStatusAsDoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.tag_feedback_status_as_done.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WorkspacesTagFeedbackStatusAsDone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[0]
            options?: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[1]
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
    const mutationDefaults = getPostV1WorkspacesTagFeedbackStatusAsDoneMutationOptions<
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

export function getPostV1WorkspacesUpdateMutationKey() {
  return ['v1', '/v1/workspaces/update', 'POST'] as const
}

export function getPostV1WorkspacesUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workspaces.update.post>[0]
      options?: Parameters<typeof client.v1.workspaces.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WorkspacesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workspaces.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.workspaces.update.post>[0]
            options?: Parameters<typeof client.v1.workspaces.update.post>[1]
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
    const mutationDefaults = getPostV1WorkspacesUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1WorkspacesUpdateNameMutationKey() {
  return ['v1', '/v1/workspaces/update_name', 'POST'] as const
}

export function getPostV1WorkspacesUpdateNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workspaces.update_name.post>[0]
      options?: Parameters<typeof client.v1.workspaces.update_name.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesUpdateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.update_name.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1WorkspacesUpdateName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.workspaces.update_name.post>[0]
            options?: Parameters<typeof client.v1.workspaces.update_name.post>[1]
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
    const mutationDefaults = getPostV1WorkspacesUpdateNameMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
