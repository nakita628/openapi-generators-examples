import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostCreateConnectorProfileKey() {
  return ['create-connector-profile', '/create-connector-profile', 'POST'] as const
}

export function usePostCreateConnectorProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['create-connector-profile']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['create-connector-profile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['create-connector-profile']['post']>[0]
      options?: Parameters<(typeof client)['create-connector-profile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateConnectorProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['create-connector-profile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['create-connector-profile']['post']>[0]
        options?: Parameters<(typeof client)['create-connector-profile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['create-connector-profile']['post']>[0]
            options?: Parameters<(typeof client)['create-connector-profile']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['create-connector-profile'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateFlowKey() {
  return ['create-flow', '/create-flow', 'POST'] as const
}

export function usePostCreateFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['create-flow']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['create-flow']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['create-flow']['post']>[0]
      options?: Parameters<(typeof client)['create-flow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateFlowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['create-flow']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['create-flow']['post']>[0]
        options?: Parameters<(typeof client)['create-flow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['create-flow']['post']>[0]
            options?: Parameters<(typeof client)['create-flow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['create-flow'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteConnectorProfileKey() {
  return ['delete-connector-profile', '/delete-connector-profile', 'POST'] as const
}

export function usePostDeleteConnectorProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['delete-connector-profile']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['delete-connector-profile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['delete-connector-profile']['post']>[0]
      options?: Parameters<(typeof client)['delete-connector-profile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteConnectorProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['delete-connector-profile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['delete-connector-profile']['post']>[0]
        options?: Parameters<(typeof client)['delete-connector-profile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['delete-connector-profile']['post']>[0]
            options?: Parameters<(typeof client)['delete-connector-profile']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['delete-connector-profile'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteFlowKey() {
  return ['delete-flow', '/delete-flow', 'POST'] as const
}

export function usePostDeleteFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delete-flow']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['delete-flow']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['delete-flow']['post']>[0]
      options?: Parameters<(typeof client)['delete-flow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteFlowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['delete-flow']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['delete-flow']['post']>[0]
        options?: Parameters<(typeof client)['delete-flow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['delete-flow']['post']>[0]
            options?: Parameters<(typeof client)['delete-flow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['delete-flow'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeConnectorKey() {
  return ['describe-connector', '/describe-connector', 'POST'] as const
}

export function usePostDescribeConnector<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connector']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-connector']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['describe-connector']['post']>[0]
      options?: Parameters<(typeof client)['describe-connector']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['describe-connector']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['describe-connector']['post']>[0]
        options?: Parameters<(typeof client)['describe-connector']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['describe-connector']['post']>[0]
            options?: Parameters<(typeof client)['describe-connector']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['describe-connector'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeConnectorEntityKey() {
  return ['describe-connector-entity', '/describe-connector-entity', 'POST'] as const
}

export function usePostDescribeConnectorEntity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connector-entity']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-connector-entity']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['describe-connector-entity']['post']>[0]
      options?: Parameters<(typeof client)['describe-connector-entity']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeConnectorEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['describe-connector-entity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['describe-connector-entity']['post']>[0]
        options?: Parameters<(typeof client)['describe-connector-entity']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['describe-connector-entity']['post']>[0]
            options?: Parameters<(typeof client)['describe-connector-entity']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['describe-connector-entity'].post(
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

export function getPostDescribeConnectorProfilesKey() {
  return ['describe-connector-profiles', '/describe-connector-profiles', 'POST'] as const
}

export function usePostDescribeConnectorProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connector-profiles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-connector-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['describe-connector-profiles']['post']>[0]
      options?: Parameters<(typeof client)['describe-connector-profiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeConnectorProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['describe-connector-profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['describe-connector-profiles']['post']>[0]
        options?: Parameters<(typeof client)['describe-connector-profiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['describe-connector-profiles']['post']>[0]
            options?: Parameters<(typeof client)['describe-connector-profiles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['describe-connector-profiles'].post(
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

export function getPostDescribeConnectorsKey() {
  return ['describe-connectors', '/describe-connectors', 'POST'] as const
}

export function usePostDescribeConnectors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-connectors']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-connectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['describe-connectors']['post']>[0]
      options?: Parameters<(typeof client)['describe-connectors']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['describe-connectors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['describe-connectors']['post']>[0]
        options?: Parameters<(typeof client)['describe-connectors']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['describe-connectors']['post']>[0]
            options?: Parameters<(typeof client)['describe-connectors']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['describe-connectors'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeFlowKey() {
  return ['describe-flow', '/describe-flow', 'POST'] as const
}

export function usePostDescribeFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['describe-flow']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['describe-flow']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['describe-flow']['post']>[0]
      options?: Parameters<(typeof client)['describe-flow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeFlowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['describe-flow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['describe-flow']['post']>[0]
        options?: Parameters<(typeof client)['describe-flow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['describe-flow']['post']>[0]
            options?: Parameters<(typeof client)['describe-flow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['describe-flow'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeFlowExecutionRecordsKey() {
  return ['describe-flow-execution-records', '/describe-flow-execution-records', 'POST'] as const
}

export function usePostDescribeFlowExecutionRecords<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-flow-execution-records']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-flow-execution-records']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['describe-flow-execution-records']['post']>[0]
      options?: Parameters<(typeof client)['describe-flow-execution-records']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeFlowExecutionRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['describe-flow-execution-records']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['describe-flow-execution-records']['post']>[0]
        options?: Parameters<(typeof client)['describe-flow-execution-records']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['describe-flow-execution-records']['post']>[0]
            options?: Parameters<(typeof client)['describe-flow-execution-records']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['describe-flow-execution-records'].post(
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

export function getPostListConnectorEntitiesKey() {
  return ['list-connector-entities', '/list-connector-entities', 'POST'] as const
}

export function usePostListConnectorEntities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-connector-entities']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['list-connector-entities']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['list-connector-entities']['post']>[0]
      options?: Parameters<(typeof client)['list-connector-entities']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListConnectorEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['list-connector-entities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['list-connector-entities']['post']>[0]
        options?: Parameters<(typeof client)['list-connector-entities']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['list-connector-entities']['post']>[0]
            options?: Parameters<(typeof client)['list-connector-entities']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['list-connector-entities'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListConnectorsKey() {
  return ['list-connectors', '/list-connectors', 'POST'] as const
}

export function usePostListConnectors<
  TError = Exclude<Awaited<ReturnType<(typeof client)['list-connectors']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['list-connectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['list-connectors']['post']>[0]
      options?: Parameters<(typeof client)['list-connectors']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['list-connectors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['list-connectors']['post']>[0]
        options?: Parameters<(typeof client)['list-connectors']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['list-connectors']['post']>[0]
            options?: Parameters<(typeof client)['list-connectors']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['list-connectors'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListFlowsKey() {
  return ['list-flows', '/list-flows', 'POST'] as const
}

export function usePostListFlows<
  TError = Exclude<Awaited<ReturnType<(typeof client)['list-flows']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['list-flows']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['list-flows']['post']>[0]
      options?: Parameters<(typeof client)['list-flows']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListFlowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['list-flows']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['list-flows']['post']>[0]
        options?: Parameters<(typeof client)['list-flows']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['list-flows']['post']>[0]
            options?: Parameters<(typeof client)['list-flows']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['list-flows'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegisterConnectorKey() {
  return ['register-connector', '/register-connector', 'POST'] as const
}

export function usePostRegisterConnector<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['register-connector']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['register-connector']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['register-connector']['post']>[0]
      options?: Parameters<(typeof client)['register-connector']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegisterConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['register-connector']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['register-connector']['post']>[0]
        options?: Parameters<(typeof client)['register-connector']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['register-connector']['post']>[0]
            options?: Parameters<(typeof client)['register-connector']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['register-connector'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartFlowKey() {
  return ['start-flow', '/start-flow', 'POST'] as const
}

export function usePostStartFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['start-flow']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['start-flow']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['start-flow']['post']>[0]
      options?: Parameters<(typeof client)['start-flow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartFlowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['start-flow']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['start-flow']['post']>[0]
        options?: Parameters<(typeof client)['start-flow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['start-flow']['post']>[0]
            options?: Parameters<(typeof client)['start-flow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['start-flow'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStopFlowKey() {
  return ['stop-flow', '/stop-flow', 'POST'] as const
}

export function usePostStopFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stop-flow']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stop-flow']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['stop-flow']['post']>[0]
      options?: Parameters<(typeof client)['stop-flow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStopFlowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['stop-flow']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['stop-flow']['post']>[0]
        options?: Parameters<(typeof client)['stop-flow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['stop-flow']['post']>[0]
            options?: Parameters<(typeof client)['stop-flow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['stop-flow'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnregisterConnectorKey() {
  return ['unregister-connector', '/unregister-connector', 'POST'] as const
}

export function usePostUnregisterConnector<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['unregister-connector']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['unregister-connector']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['unregister-connector']['post']>[0]
      options?: Parameters<(typeof client)['unregister-connector']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnregisterConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['unregister-connector']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['unregister-connector']['post']>[0]
        options?: Parameters<(typeof client)['unregister-connector']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['unregister-connector']['post']>[0]
            options?: Parameters<(typeof client)['unregister-connector']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['unregister-connector'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateConnectorProfileKey() {
  return ['update-connector-profile', '/update-connector-profile', 'POST'] as const
}

export function usePostUpdateConnectorProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-connector-profile']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['update-connector-profile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['update-connector-profile']['post']>[0]
      options?: Parameters<(typeof client)['update-connector-profile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateConnectorProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['update-connector-profile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['update-connector-profile']['post']>[0]
        options?: Parameters<(typeof client)['update-connector-profile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['update-connector-profile']['post']>[0]
            options?: Parameters<(typeof client)['update-connector-profile']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['update-connector-profile'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateConnectorRegistrationKey() {
  return ['update-connector-registration', '/update-connector-registration', 'POST'] as const
}

export function usePostUpdateConnectorRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-connector-registration']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['update-connector-registration']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['update-connector-registration']['post']>[0]
      options?: Parameters<(typeof client)['update-connector-registration']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateConnectorRegistrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['update-connector-registration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['update-connector-registration']['post']>[0]
        options?: Parameters<(typeof client)['update-connector-registration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['update-connector-registration']['post']>[0]
            options?: Parameters<(typeof client)['update-connector-registration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['update-connector-registration'].post(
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

export function getPostUpdateFlowKey() {
  return ['update-flow', '/update-flow', 'POST'] as const
}

export function usePostUpdateFlow<
  TError = Exclude<Awaited<ReturnType<(typeof client)['update-flow']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['update-flow']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['update-flow']['post']>[0]
      options?: Parameters<(typeof client)['update-flow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateFlowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['update-flow']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['update-flow']['post']>[0]
        options?: Parameters<(typeof client)['update-flow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['update-flow']['post']>[0]
            options?: Parameters<(typeof client)['update-flow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['update-flow'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
