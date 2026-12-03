import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCreateConnectorProfileKey() {
  return ['create-connector-profile'] as const
}

export function getCreateFlowKey() {
  return ['create-flow'] as const
}

export function getDeleteConnectorProfileKey() {
  return ['delete-connector-profile'] as const
}

export function getDeleteFlowKey() {
  return ['delete-flow'] as const
}

export function getDescribeConnectorKey() {
  return ['describe-connector'] as const
}

export function getDescribeConnectorEntityKey() {
  return ['describe-connector-entity'] as const
}

export function getDescribeConnectorProfilesKey() {
  return ['describe-connector-profiles'] as const
}

export function getDescribeConnectorsKey() {
  return ['describe-connectors'] as const
}

export function getDescribeFlowKey() {
  return ['describe-flow'] as const
}

export function getDescribeFlowExecutionRecordsKey() {
  return ['describe-flow-execution-records'] as const
}

export function getListConnectorEntitiesKey() {
  return ['list-connector-entities'] as const
}

export function getListConnectorsKey() {
  return ['list-connectors'] as const
}

export function getListFlowsKey() {
  return ['list-flows'] as const
}

export function getRegisterConnectorKey() {
  return ['register-connector'] as const
}

export function getStartFlowKey() {
  return ['start-flow'] as const
}

export function getStopFlowKey() {
  return ['stop-flow'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getUnregisterConnectorKey() {
  return ['unregister-connector'] as const
}

export function getUpdateConnectorProfileKey() {
  return ['update-connector-profile'] as const
}

export function getUpdateConnectorRegistrationKey() {
  return ['update-connector-registration'] as const
}

export function getUpdateFlowKey() {
  return ['update-flow'] as const
}

export function getPostCreateConnectorProfileMutationKey() {
  return ['create-connector-profile', '/create-connector-profile', 'POST'] as const
}

export function getPostCreateConnectorProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['create-connector-profile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['create-connector-profile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['create-connector-profile']['post']>[0]
      options?: Parameters<(typeof client)['create-connector-profile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateConnectorProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['create-connector-profile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateConnectorProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['create-connector-profile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['create-connector-profile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['create-connector-profile']['post']>[0]
            options?: Parameters<(typeof client)['create-connector-profile']['post']>[1]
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
    const mutationDefaults = getPostCreateConnectorProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateFlowMutationKey() {
  return ['create-flow', '/create-flow', 'POST'] as const
}

export function getPostCreateFlowMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['create-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['create-flow']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['create-flow']['post']>[0]
      options?: Parameters<(typeof client)['create-flow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['create-flow'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['create-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['create-flow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['create-flow']['post']>[0]
            options?: Parameters<(typeof client)['create-flow']['post']>[1]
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
    const mutationDefaults = getPostCreateFlowMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteConnectorProfileMutationKey() {
  return ['delete-connector-profile', '/delete-connector-profile', 'POST'] as const
}

export function getPostDeleteConnectorProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['delete-connector-profile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['delete-connector-profile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['delete-connector-profile']['post']>[0]
      options?: Parameters<(typeof client)['delete-connector-profile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteConnectorProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['delete-connector-profile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteConnectorProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['delete-connector-profile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['delete-connector-profile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['delete-connector-profile']['post']>[0]
            options?: Parameters<(typeof client)['delete-connector-profile']['post']>[1]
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
    const mutationDefaults = getPostDeleteConnectorProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteFlowMutationKey() {
  return ['delete-flow', '/delete-flow', 'POST'] as const
}

export function getPostDeleteFlowMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delete-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['delete-flow']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['delete-flow']['post']>[0]
      options?: Parameters<(typeof client)['delete-flow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['delete-flow'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delete-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['delete-flow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['delete-flow']['post']>[0]
            options?: Parameters<(typeof client)['delete-flow']['post']>[1]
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
    const mutationDefaults = getPostDeleteFlowMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeConnectorMutationKey() {
  return ['describe-connector', '/describe-connector', 'POST'] as const
}

export function getPostDescribeConnectorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-connector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['describe-connector']['post']>[0]
      options?: Parameters<(typeof client)['describe-connector']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['describe-connector'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeConnector<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['describe-connector']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['describe-connector']['post']>[0]
            options?: Parameters<(typeof client)['describe-connector']['post']>[1]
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
    const mutationDefaults = getPostDescribeConnectorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeConnectorEntityMutationKey() {
  return ['describe-connector-entity', '/describe-connector-entity', 'POST'] as const
}

export function getPostDescribeConnectorEntityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connector-entity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-connector-entity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['describe-connector-entity']['post']>[0]
      options?: Parameters<(typeof client)['describe-connector-entity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeConnectorEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['describe-connector-entity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeConnectorEntity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connector-entity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['describe-connector-entity']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['describe-connector-entity']['post']>[0]
            options?: Parameters<(typeof client)['describe-connector-entity']['post']>[1]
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
    const mutationDefaults = getPostDescribeConnectorEntityMutationOptions<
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

export function getPostDescribeConnectorProfilesMutationKey() {
  return ['describe-connector-profiles', '/describe-connector-profiles', 'POST'] as const
}

export function getPostDescribeConnectorProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connector-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-connector-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['describe-connector-profiles']['post']>[0]
      options?: Parameters<(typeof client)['describe-connector-profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeConnectorProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['describe-connector-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeConnectorProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connector-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['describe-connector-profiles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['describe-connector-profiles']['post']>[0]
            options?: Parameters<(typeof client)['describe-connector-profiles']['post']>[1]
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
    const mutationDefaults = getPostDescribeConnectorProfilesMutationOptions<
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

export function getPostDescribeConnectorsMutationKey() {
  return ['describe-connectors', '/describe-connectors', 'POST'] as const
}

export function getPostDescribeConnectorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connectors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-connectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['describe-connectors']['post']>[0]
      options?: Parameters<(typeof client)['describe-connectors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['describe-connectors'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeConnectors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connectors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['describe-connectors']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['describe-connectors']['post']>[0]
            options?: Parameters<(typeof client)['describe-connectors']['post']>[1]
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
    const mutationDefaults = getPostDescribeConnectorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeFlowMutationKey() {
  return ['describe-flow', '/describe-flow', 'POST'] as const
}

export function getPostDescribeFlowMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['describe-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['describe-flow']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['describe-flow']['post']>[0]
      options?: Parameters<(typeof client)['describe-flow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['describe-flow'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['describe-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['describe-flow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['describe-flow']['post']>[0]
            options?: Parameters<(typeof client)['describe-flow']['post']>[1]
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
    const mutationDefaults = getPostDescribeFlowMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeFlowExecutionRecordsMutationKey() {
  return ['describe-flow-execution-records', '/describe-flow-execution-records', 'POST'] as const
}

export function getPostDescribeFlowExecutionRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-flow-execution-records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-flow-execution-records']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['describe-flow-execution-records']['post']>[0]
      options?: Parameters<(typeof client)['describe-flow-execution-records']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeFlowExecutionRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['describe-flow-execution-records'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeFlowExecutionRecords<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-flow-execution-records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['describe-flow-execution-records']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['describe-flow-execution-records']['post']>[0]
            options?: Parameters<(typeof client)['describe-flow-execution-records']['post']>[1]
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
    const mutationDefaults = getPostDescribeFlowExecutionRecordsMutationOptions<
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

export function getPostListConnectorEntitiesMutationKey() {
  return ['list-connector-entities', '/list-connector-entities', 'POST'] as const
}

export function getPostListConnectorEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-connector-entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['list-connector-entities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['list-connector-entities']['post']>[0]
      options?: Parameters<(typeof client)['list-connector-entities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListConnectorEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['list-connector-entities'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListConnectorEntities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-connector-entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['list-connector-entities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['list-connector-entities']['post']>[0]
            options?: Parameters<(typeof client)['list-connector-entities']['post']>[1]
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
    const mutationDefaults = getPostListConnectorEntitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListConnectorsMutationKey() {
  return ['list-connectors', '/list-connectors', 'POST'] as const
}

export function getPostListConnectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['list-connectors']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['list-connectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['list-connectors']['post']>[0]
      options?: Parameters<(typeof client)['list-connectors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['list-connectors'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListConnectors<
  TError = Exclude<Awaited<ReturnType<(typeof client)['list-connectors']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['list-connectors']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['list-connectors']['post']>[0]
            options?: Parameters<(typeof client)['list-connectors']['post']>[1]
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
    const mutationDefaults = getPostListConnectorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListFlowsMutationKey() {
  return ['list-flows', '/list-flows', 'POST'] as const
}

export function getPostListFlowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['list-flows']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['list-flows']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['list-flows']['post']>[0]
      options?: Parameters<(typeof client)['list-flows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['list-flows'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListFlows<
  TError = Exclude<Awaited<ReturnType<(typeof client)['list-flows']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['list-flows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['list-flows']['post']>[0]
            options?: Parameters<(typeof client)['list-flows']['post']>[1]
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
    const mutationDefaults = getPostListFlowsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRegisterConnectorMutationKey() {
  return ['register-connector', '/register-connector', 'POST'] as const
}

export function getPostRegisterConnectorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['register-connector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['register-connector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['register-connector']['post']>[0]
      options?: Parameters<(typeof client)['register-connector']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['register-connector'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegisterConnector<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['register-connector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['register-connector']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['register-connector']['post']>[0]
            options?: Parameters<(typeof client)['register-connector']['post']>[1]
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
    const mutationDefaults = getPostRegisterConnectorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStartFlowMutationKey() {
  return ['start-flow', '/start-flow', 'POST'] as const
}

export function getPostStartFlowMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['start-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['start-flow']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['start-flow']['post']>[0]
      options?: Parameters<(typeof client)['start-flow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['start-flow'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['start-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['start-flow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['start-flow']['post']>[0]
            options?: Parameters<(typeof client)['start-flow']['post']>[1]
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
    const mutationDefaults = getPostStartFlowMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStopFlowMutationKey() {
  return ['stop-flow', '/stop-flow', 'POST'] as const
}

export function getPostStopFlowMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stop-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['stop-flow']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['stop-flow']['post']>[0]
      options?: Parameters<(typeof client)['stop-flow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStopFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stop-flow'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStopFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stop-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stop-flow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['stop-flow']['post']>[0]
            options?: Parameters<(typeof client)['stop-flow']['post']>[1]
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
    const mutationDefaults = getPostStopFlowMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUnregisterConnectorMutationKey() {
  return ['unregister-connector', '/unregister-connector', 'POST'] as const
}

export function getPostUnregisterConnectorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unregister-connector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['unregister-connector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['unregister-connector']['post']>[0]
      options?: Parameters<(typeof client)['unregister-connector']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnregisterConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['unregister-connector'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnregisterConnector<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unregister-connector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['unregister-connector']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['unregister-connector']['post']>[0]
            options?: Parameters<(typeof client)['unregister-connector']['post']>[1]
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
    const mutationDefaults = getPostUnregisterConnectorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateConnectorProfileMutationKey() {
  return ['update-connector-profile', '/update-connector-profile', 'POST'] as const
}

export function getPostUpdateConnectorProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-connector-profile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['update-connector-profile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['update-connector-profile']['post']>[0]
      options?: Parameters<(typeof client)['update-connector-profile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateConnectorProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['update-connector-profile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateConnectorProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-connector-profile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['update-connector-profile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['update-connector-profile']['post']>[0]
            options?: Parameters<(typeof client)['update-connector-profile']['post']>[1]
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
    const mutationDefaults = getPostUpdateConnectorProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateConnectorRegistrationMutationKey() {
  return ['update-connector-registration', '/update-connector-registration', 'POST'] as const
}

export function getPostUpdateConnectorRegistrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-connector-registration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['update-connector-registration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['update-connector-registration']['post']>[0]
      options?: Parameters<(typeof client)['update-connector-registration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateConnectorRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['update-connector-registration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateConnectorRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-connector-registration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['update-connector-registration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['update-connector-registration']['post']>[0]
            options?: Parameters<(typeof client)['update-connector-registration']['post']>[1]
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
    const mutationDefaults = getPostUpdateConnectorRegistrationMutationOptions<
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

export function getPostUpdateFlowMutationKey() {
  return ['update-flow', '/update-flow', 'POST'] as const
}

export function getPostUpdateFlowMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['update-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['update-flow']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['update-flow']['post']>[0]
      options?: Parameters<(typeof client)['update-flow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['update-flow'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['update-flow']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['update-flow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['update-flow']['post']>[0]
            options?: Parameters<(typeof client)['update-flow']['post']>[1]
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
    const mutationDefaults = getPostUpdateFlowMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
