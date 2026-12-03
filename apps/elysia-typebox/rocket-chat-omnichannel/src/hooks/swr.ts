import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1LivechatUsersTypeKey(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/users/{type}', params, keyArgs] as const
}

export function useGetApiV1LivechatUsersType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUsersTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatUsersType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUsersTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatUsersTypeKey() {
  return ['api', '/api/v1/livechat/users/{type}', 'POST'] as const
}

export function usePostApiV1LivechatUsersType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatUsersTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .users(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatUsersTypeIdKey(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
) {
  return ['api', '/api/v1/livechat/users/{type}/{_id}', params, params2] as const
}

export function useGetApiV1LivechatUsersTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUsersTypeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .users(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatUsersTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUsersTypeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .users(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1LivechatUsersTypeIdKey() {
  return ['api', '/api/v1/livechat/users/{type}/{_id}', 'DELETE'] as const
}

export function useDeleteApiV1LivechatUsersTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LivechatUsersTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .users(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatAgentInfoRidTokenKey(
  params: Parameters<(typeof client.api.v1.livechat)['agent.info']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>[0],
) {
  return ['api', '/api/v1/livechat/agent.info/{rid}/{token}', params, params2] as const
}

export function useGetApiV1LivechatAgentInfoRidToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.info']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAgentInfoRidTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['agent.info'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAgentInfoRidToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.info']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAgentInfoRidTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['agent.info'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAgentNextTokenKey(
  params: Parameters<(typeof client.api.v1.livechat)['agent.next']>[0],
) {
  return ['api', '/api/v1/livechat/agent.next/{token}', params] as const
}

export function useGetApiV1LivechatAgentNextToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.next']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAgentNextTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['agent.next'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAgentNextToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.next']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAgentNextTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['agent.next'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatAgentsSaveInfoKey() {
  return ['api', '/api/v1/livechat/agents.saveInfo', 'POST'] as const
}

export function usePostApiV1LivechatAgentsSaveInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatAgentsSaveInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['agents.saveInfo'].post(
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

export function getPostApiV1LivechatAgentStatusKey() {
  return ['api', '/api/v1/livechat/agent.status', 'POST'] as const
}

export function usePostApiV1LivechatAgentStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['agent.status']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['agent.status']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatAgentStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['agent.status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['agent.status'].post(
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

export function getGetApiV1OmnichannelContactKey(
  options: Parameters<typeof client.api.v1.omnichannel.contact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contact', keyArgs] as const
}

export function useGetApiV1OmnichannelContact<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.omnichannel.contact.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.omnichannel.contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OmnichannelContact<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.omnichannel.contact.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.omnichannel.contact.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1OmnichannelContactKey() {
  return ['api', '/api/v1/omnichannel/contact', 'POST'] as const
}

export function usePostApiV1OmnichannelContact<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.omnichannel.contact.post>[0]
      options: Parameters<typeof client.api.v1.omnichannel.contact.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OmnichannelContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.omnichannel.contact.post>[0]
        options: Parameters<typeof client.api.v1.omnichannel.contact.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.omnichannel.contact.post>[0]
            options: Parameters<typeof client.api.v1.omnichannel.contact.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.omnichannel.contact.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OmnichannelContactSearchKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contact.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contact.search', keyArgs] as const
}

export function useGetApiV1OmnichannelContactSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contact.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.omnichannel['contact.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OmnichannelContactSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contact.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.omnichannel['contact.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1OmnichannelContactsKey() {
  return ['api', '/api/v1/omnichannel/contacts', 'POST'] as const
}

export function usePostApiV1OmnichannelContacts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contacts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.omnichannel.contacts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.omnichannel.contacts.post>[0]
      options: Parameters<typeof client.api.v1.omnichannel.contacts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OmnichannelContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.omnichannel.contacts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.omnichannel.contacts.post>[0]
        options: Parameters<typeof client.api.v1.omnichannel.contacts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.omnichannel.contacts.post>[0]
            options: Parameters<typeof client.api.v1.omnichannel.contacts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.omnichannel.contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1OmnichannelContactsUpdateKey() {
  return ['api', '/api/v1/omnichannel/contacts.update', 'POST'] as const
}

export function usePostApiV1OmnichannelContactsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[0]
      options: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OmnichannelContactsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[0]
        options: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[0]
            options: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.omnichannel['contacts.update'].post(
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

export function getPostApiV1OmnichannelContactsConflictsKey() {
  return ['api', '/api/v1/omnichannel/contacts.conflicts', 'POST'] as const
}

export function usePostApiV1OmnichannelContactsConflicts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[0]
      options: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OmnichannelContactsConflictsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[0]
        options: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[0]
            options: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.omnichannel['contacts.conflicts'].post(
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

export function getGetApiV1OmnichannelContactsGetKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.get', keyArgs] as const
}

export function useGetApiV1OmnichannelContactsGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.omnichannel['contacts.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OmnichannelContactsGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.omnichannel['contacts.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1OmnichannelContactsSearchKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.search', keyArgs] as const
}

export function useGetApiV1OmnichannelContactsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.omnichannel['contacts.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OmnichannelContactsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.omnichannel['contacts.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1OmnichannelContactsChannelsKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.channels', keyArgs] as const
}

export function useGetApiV1OmnichannelContactsChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.omnichannel['contacts.channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OmnichannelContactsChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.omnichannel['contacts.channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1OmnichannelContactsHistoryKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.history', keyArgs] as const
}

export function useGetApiV1OmnichannelContactsHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.omnichannel['contacts.history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OmnichannelContactsHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.omnichannel['contacts.history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1OmnichannelContactsCheckExistenceKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.checkExistence', keyArgs] as const
}

export function useGetApiV1OmnichannelContactsCheckExistence<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsCheckExistenceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.omnichannel['contacts.checkExistence'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OmnichannelContactsCheckExistence<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OmnichannelContactsCheckExistenceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.omnichannel['contacts.checkExistence'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1OmnichannelContactsBlockKey() {
  return ['api', '/api/v1/omnichannel/contacts.block', 'POST'] as const
}

export function usePostApiV1OmnichannelContactsBlock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.block']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.block']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[0]
      options: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OmnichannelContactsBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[0]
        options: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[0]
            options: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.omnichannel['contacts.block'].post(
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

export function getPostApiV1OmnichannelContactsUnblockKey() {
  return ['api', '/api/v1/omnichannel/contacts.unblock', 'POST'] as const
}

export function usePostApiV1OmnichannelContactsUnblock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[0]
      options: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OmnichannelContactsUnblockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[0]
        options: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[0]
            options: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.omnichannel['contacts.unblock'].post(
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

export function getGetApiV1LivechatAnalyticsAgentOverviewKey(
  options: Parameters<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/agent-overview', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsAgentOverview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsAgentOverviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics['agent-overview'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsAgentOverview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsAgentOverviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics['agent-overview'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsOverviewKey(
  options: Parameters<typeof client.api.v1.livechat.analytics.overview.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/overview', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsOverview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.analytics.overview.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsOverviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.analytics.overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsOverview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.analytics.overview.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsOverviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.analytics.overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatConfigKey(
  options?: Parameters<typeof client.api.v1.livechat.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/config', keyArgs] as const
}

export function useGetApiV1LivechatConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.livechat.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.livechat.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatRoomsKey(
  options: Parameters<typeof client.api.v1.livechat.rooms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/rooms', keyArgs] as const
}

export function useGetApiV1LivechatRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.rooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRoomsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.rooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRoomsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatRoomKey(
  options: Parameters<typeof client.api.v1.livechat.room.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/room', keyArgs] as const
}

export function useGetApiV1LivechatRoom<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.room.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRoomKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.room.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatRoom<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.room.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRoomKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.room.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatRoomCloseKey() {
  return ['api', '/api/v1/livechat/room.close', 'POST'] as const
}

export function usePostApiV1LivechatRoomClose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.close']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.close']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomCloseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['room.close']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[0]
        options?: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[0]
            options?: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['room.close'].post(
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

export function getPostApiV1LivechatRoomCloseByUserKey() {
  return ['api', '/api/v1/livechat/room.closeByUser', 'POST'] as const
}

export function usePostApiV1LivechatRoomCloseByUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.closeByUser']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.closeByUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomCloseByUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['room.closeByUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['room.closeByUser'].post(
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

export function getGetApiV1LivechatRoomJoinKey(
  options: Parameters<(typeof client.api.v1.livechat)['room.join']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/room.join', keyArgs] as const
}

export function useGetApiV1LivechatRoomJoin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['room.join']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRoomJoinKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['room.join'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatRoomJoin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['room.join']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRoomJoinKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['room.join'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatRoomSaveInfoKey() {
  return ['api', '/api/v1/livechat/room.saveInfo', 'POST'] as const
}

export function usePostApiV1LivechatRoomSaveInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.saveInfo']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.saveInfo']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomSaveInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['room.saveInfo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['room.saveInfo'].post(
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

export function getPostApiV1LivechatRoomForwardKey() {
  return ['api', '/api/v1/livechat/room.forward', 'POST'] as const
}

export function usePostApiV1LivechatRoomForward<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.forward']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.forward']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomForwardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['room.forward']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['room.forward'].post(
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

export function getGetApiV1LivechatTransferHistoryRidKey(
  params: Parameters<(typeof client.api.v1.livechat)['transfer.history']>[0],
  options: Parameters<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/transfer.history/{rid}', params, keyArgs] as const
}

export function useGetApiV1LivechatTransferHistoryRid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['transfer.history']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTransferHistoryRidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['transfer.history'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatTransferHistoryRid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['transfer.history']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTransferHistoryRidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['transfer.history'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatRoomSurveyKey() {
  return ['api', '/api/v1/livechat/room.survey', 'POST'] as const
}

export function usePostApiV1LivechatRoomSurvey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.survey']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.survey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomSurveyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['room.survey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[0]
        options?: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[0]
            options?: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['room.survey'].post(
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

export function getPostApiV1LivechatRoomOnHoldKey() {
  return ['api', '/api/v1/livechat/room.onHold', 'POST'] as const
}

export function usePostApiV1LivechatRoomOnHold<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.onHold']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.onHold']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomOnHoldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['room.onHold']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['room.onHold'].post(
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

export function getPostApiV1LivechatUploadRidKey() {
  return ['api', '/api/v1/livechat/upload/{rid}', 'POST'] as const
}

export function usePostApiV1LivechatUploadRid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.upload>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.upload>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.upload>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatUploadRidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.upload>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .upload(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LivechatRoomRidPriorityKey() {
  return ['api', '/api/v1/livechat/room/{rid}/priority', 'POST'] as const
}

export function usePostApiV1LivechatRoomRidPriority<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.room>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomRidPriorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.livechat.room>['priority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .room(params)
          .priority.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1LivechatRoomRidPriorityKey() {
  return ['api', '/api/v1/livechat/room/{rid}/priority', 'DELETE'] as const
}

export function useDeleteApiV1LivechatRoomRidPriority<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.room>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LivechatRoomRidPriorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>[1]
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
              ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .room(params)
          .priority.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LivechatRoomsRemoveAllClosedRoomsKey() {
  return ['api', '/api/v1/livechat/rooms.removeAllClosedRooms', 'POST'] as const
}

export function usePostApiV1LivechatRoomsRemoveAllClosedRooms<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomsRemoveAllClosedRoomsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>[0]
        options: Parameters<
          (typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']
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
              (typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']
            >[0]
            options: Parameters<
              (typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['rooms.removeAllClosedRooms'].post(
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

export function getPostApiV1LivechatRoomsDeleteKey() {
  return ['api', '/api/v1/livechat/rooms.delete', 'POST'] as const
}

export function usePostApiV1LivechatRoomsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['rooms.delete'].post(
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

export function getPostApiV1LivechatRoomResumeOnHoldKey() {
  return ['api', '/api/v1/livechat/room.resumeOnHold', 'POST'] as const
}

export function usePostApiV1LivechatRoomResumeOnHold<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatRoomResumeOnHoldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['room.resumeOnHold'].post(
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

export function getGetApiV1LivechatRoomsFiltersKey() {
  return ['api', '/api/v1/livechat/rooms/filters'] as const
}

export function useGetApiV1LivechatRoomsFilters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.rooms.filters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRoomsFiltersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.rooms.filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatRoomsFilters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.rooms.filters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRoomsFiltersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.rooms.filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatVisitorDepartmentTransferKey() {
  return ['api', '/api/v1/livechat/visitor/department.transfer', 'POST'] as const
}

export function usePostApiV1LivechatVisitorDepartmentTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>[0]
      options?: Parameters<
        (typeof client.api.v1.livechat.visitor)['department.transfer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatVisitorDepartmentTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>[0]
        options?: Parameters<
          (typeof client.api.v1.livechat.visitor)['department.transfer']['post']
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
              (typeof client.api.v1.livechat.visitor)['department.transfer']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1.livechat.visitor)['department.transfer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.visitor['department.transfer'].post(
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

export function getGetApiV1LivechatDepartmentKey(
  options: Parameters<typeof client.api.v1.livechat.department.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department', keyArgs] as const
}

export function useGetApiV1LivechatDepartment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.department.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.department.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatDepartment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.department.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.department.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatDepartmentKey() {
  return ['api', '/api/v1/livechat/department', 'POST'] as const
}

export function usePostApiV1LivechatDepartment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.department.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.livechat.department.post>[0]
      options: Parameters<typeof client.api.v1.livechat.department.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatDepartmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.department.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.livechat.department.post>[0]
        options: Parameters<typeof client.api.v1.livechat.department.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.livechat.department.post>[0]
            options: Parameters<typeof client.api.v1.livechat.department.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.department.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatDepartmentIdKey(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department/{_id}', params, keyArgs] as const
}

export function useGetApiV1LivechatDepartmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.department(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatDepartmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.department(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1LivechatDepartmentIdKey() {
  return ['api', '/api/v1/livechat/department/{_id}', 'PUT'] as const
}

export function usePutApiV1LivechatDepartmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1LivechatDepartmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .department(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1LivechatDepartmentIdKey() {
  return ['api', '/api/v1/livechat/department/{_id}', 'DELETE'] as const
}

export function useDeleteApiV1LivechatDepartmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LivechatDepartmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .department(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatDepartmentAutocompleteKey(
  options: Parameters<(typeof client.api.v1.livechat)['department.autocomplete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department.autocomplete', keyArgs] as const
}

export function useGetApiV1LivechatDepartmentAutocomplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['department.autocomplete']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentAutocompleteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['department.autocomplete'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatDepartmentAutocomplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['department.autocomplete']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentAutocompleteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['department.autocomplete'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatDepartmentIdAgentsKey(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department/{_id}/agents', params, keyArgs] as const
}

export function useGetApiV1LivechatDepartmentIdAgents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentIdAgentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .department(params)
          .agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatDepartmentIdAgents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentIdAgentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .department(params)
          .agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatDepartmentIdAgentsKey() {
  return ['api', '/api/v1/livechat/department/{_id}/agents', 'POST'] as const
}

export function usePostApiV1LivechatDepartmentIdAgents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['agents']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatDepartmentIdAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['agents']['post']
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
              ReturnType<typeof client.api.v1.livechat.department>['agents']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.livechat.department>['agents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .department(params)
          .agents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatDepartmentListByIdsKey(
  options: Parameters<(typeof client.api.v1.livechat)['department.listByIds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department.listByIds', keyArgs] as const
}

export function useGetApiV1LivechatDepartmentListByIds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['department.listByIds']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentListByIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['department.listByIds'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatDepartmentListByIds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['department.listByIds']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentListByIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['department.listByIds'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDepartmentsAmountOfChatsKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/amount-of-chats', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDepartmentsAmountOfChats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsAmountOfChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['amount-of-chats'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDepartmentsAmountOfChats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsAmountOfChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['amount-of-chats'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDepartmentsAverageServiceTimeKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/average-service-time', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDepartmentsAverageServiceTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsAverageServiceTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['average-service-time'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDepartmentsAverageServiceTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsAverageServiceTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['average-service-time'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    keyArgs,
  ] as const
}

export function useGetApiV1LivechatAnalyticsDepartmentsAverageChatDurationTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['average-chat-duration-time'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDepartmentsAverageChatDurationTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['average-chat-duration-time'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDepartmentsTotalServiceTimeKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/total-service-time', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDepartmentsTotalServiceTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsTotalServiceTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['total-service-time'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDepartmentsTotalServiceTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsTotalServiceTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['total-service-time'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/average-waiting-time', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDepartmentsAverageWaitingTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['average-waiting-time'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDepartmentsAverageWaitingTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['average-waiting-time'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/total-transferred-chats', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDepartmentsTotalTransferredChats<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['total-transferred-chats'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDepartmentsTotalTransferredChats<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['total-transferred-chats'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/total-abandoned-chats', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDepartmentsTotalAbandonedChats<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['total-abandoned-chats'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDepartmentsTotalAbandonedChats<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['total-abandoned-chats'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    keyArgs,
  ] as const
}

export function useGetApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChats<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['percentage-abandoned-chats'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChats<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.departments['percentage-abandoned-chats'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatDepartmentsArchivedKey() {
  return ['api', '/api/v1/livechat/departments/archived'] as const
}

export function useGetApiV1LivechatDepartmentsArchived<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.departments.archived.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentsArchivedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.departments.archived.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatDepartmentsArchived<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.departments.archived.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentsArchivedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.departments.archived.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatDepartmentIdArchiveKey() {
  return ['api', '/api/v1/livechat/department/{_id}/archive', 'POST'] as const
}

export function usePostApiV1LivechatDepartmentIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['archive']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.livechat.department>['archive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['archive']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['archive']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatDepartmentIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.livechat.department>['archive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['archive']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['archive']['post']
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
              ReturnType<typeof client.api.v1.livechat.department>['archive']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.livechat.department>['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .department(params)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LivechatDepartmentIdUnarchiveKey() {
  return ['api', '/api/v1/livechat/department/{_id}/unarchive', 'POST'] as const
}

export function usePostApiV1LivechatDepartmentIdUnarchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatDepartmentIdUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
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
              ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .department(params)
          .unarchive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatDepartmentIsDepartmentCreationAvailableKey() {
  return ['api', '/api/v1/livechat/department/isDepartmentCreationAvailable'] as const
}

export function useGetApiV1LivechatDepartmentIsDepartmentCreationAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentIsDepartmentCreationAvailableKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.department.isDepartmentCreationAvailable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatDepartmentIsDepartmentCreationAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatDepartmentIsDepartmentCreationAvailableKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.department.isDepartmentCreationAvailable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatCustomFieldsSaveKey() {
  return ['api', '/api/v1/livechat/custom-fields.save', 'POST'] as const
}

export function usePostApiV1LivechatCustomFieldsSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.save']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.save']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatCustomFieldsSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.save']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['custom-fields.save'].post(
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

export function getPostApiV1LivechatCustomFieldKey() {
  return ['api', '/api/v1/livechat/custom.field', 'POST'] as const
}

export function usePostApiV1LivechatCustomField<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.field']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.field']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatCustomFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.field']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[0]
        options?: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[0]
            options?: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['custom.field'].post(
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

export function getPostApiV1LivechatCustomFieldsKey() {
  return ['api', '/api/v1/livechat/custom.fields', 'POST'] as const
}

export function usePostApiV1LivechatCustomFields<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.fields']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.fields']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.fields']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[0]
        options?: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[0]
            options?: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['custom.fields'].post(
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

export function getGetApiV1LivechatCustomFieldsKey(
  options: Parameters<(typeof client.api.v1.livechat)['custom-fields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/custom-fields', keyArgs] as const
}

export function useGetApiV1LivechatCustomFields<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['custom-fields']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatCustomFieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['custom-fields'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatCustomFields<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['custom-fields']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatCustomFieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['custom-fields'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatCustomFieldsIdKey(
  params: Parameters<(typeof client.api.v1.livechat)['custom-fields']>[0],
) {
  return ['api', '/api/v1/livechat/custom-fields/{_id}', params] as const
}

export function useGetApiV1LivechatCustomFieldsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['custom-fields']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatCustomFieldsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['custom-fields'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatCustomFieldsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['custom-fields']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatCustomFieldsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['custom-fields'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatCustomFieldsDeleteKey() {
  return ['api', '/api/v1/livechat/custom-fields.delete', 'POST'] as const
}

export function usePostApiV1LivechatCustomFieldsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatCustomFieldsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['custom-fields.delete'].post(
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

export function getPostApiV1LivechatPageVisitedKey() {
  return ['api', '/api/v1/livechat/page.visited', 'POST'] as const
}

export function usePostApiV1LivechatPageVisited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['page.visited']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['page.visited']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatPageVisitedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['page.visited']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[0]
        options?: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[0]
            options?: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['page.visited'].post(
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

export function getPostApiV1LivechatTranscriptKey() {
  return ['api', '/api/v1/livechat/transcript', 'POST'] as const
}

export function usePostApiV1LivechatTranscript<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.transcript.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.transcript.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.livechat.transcript.post>[0]
      options?: Parameters<typeof client.api.v1.livechat.transcript.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatTranscriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.transcript.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.livechat.transcript.post>[0]
        options?: Parameters<typeof client.api.v1.livechat.transcript.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.livechat.transcript.post>[0]
            options?: Parameters<typeof client.api.v1.livechat.transcript.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.transcript.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LivechatTranscriptRidKey() {
  return ['api', '/api/v1/livechat/transcript/{rid}', 'POST'] as const
}

export function usePostApiV1LivechatTranscriptRid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.transcript>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatTranscriptRidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .transcript(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1LivechatTranscriptRidKey() {
  return ['api', '/api/v1/livechat/transcript/{rid}', 'DELETE'] as const
}

export function useDeleteApiV1LivechatTranscriptRid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.transcript>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LivechatTranscriptRidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .transcript(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1OmnichannelRidRequestTranscriptKey() {
  return ['api', '/api/v1/omnichannel/{rid}/request-transcript', 'POST'] as const
}

export function usePostApiV1OmnichannelRidRequestTranscript<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.omnichannel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OmnichannelRidRequestTranscriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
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
              ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .omnichannel(params)
          ['request-transcript'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatAgentsAgentIdDepartmentsKey(
  params: Parameters<typeof client.api.v1.livechat.agents>[0],
) {
  return ['api', '/api/v1/livechat/agents/{agentId}/departments', params] as const
}

export function useGetApiV1LivechatAgentsAgentIdDepartments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.agents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAgentsAgentIdDepartmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .agents(params)
          .departments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAgentsAgentIdDepartments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.agents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAgentsAgentIdDepartmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .agents(params)
          .departments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsAgentsAverageServiceTimeKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/agents/average-service-time', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsAgentsAverageServiceTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsAgentsAverageServiceTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.agents['average-service-time'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsAgentsAverageServiceTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsAgentsAverageServiceTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.agents['average-service-time'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsAgentsTotalServiceTimeKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/agents/total-service-time', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsAgentsTotalServiceTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsAgentsTotalServiceTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.agents['total-service-time'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsAgentsTotalServiceTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsAgentsTotalServiceTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.agents['total-service-time'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/agents/available-for-service-history',
    keyArgs,
  ] as const
}

export function useGetApiV1LivechatAnalyticsAgentsAvailableForServiceHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.agents['available-for-service-history'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsAgentsAvailableForServiceHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.agents['available-for-service-history'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAppearanceKey() {
  return ['api', '/api/v1/livechat/appearance'] as const
}

export function useGetApiV1LivechatAppearance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.appearance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAppearanceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.appearance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAppearance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.appearance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAppearanceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.appearance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatAppearanceKey() {
  return ['api', '/api/v1/livechat/appearance', 'POST'] as const
}

export function usePostApiV1LivechatAppearance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.appearance.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.livechat.appearance.post>[0]
      options: Parameters<typeof client.api.v1.livechat.appearance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatAppearanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.appearance.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.livechat.appearance.post>[0]
        options: Parameters<typeof client.api.v1.livechat.appearance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.livechat.appearance.post>[0]
            options: Parameters<typeof client.api.v1.livechat.appearance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.appearance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatBusinessHoursKey(
  options: Parameters<(typeof client.api.v1.livechat)['business-hours']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/business-hours', keyArgs] as const
}

export function useGetApiV1LivechatBusinessHours<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['business-hours']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatBusinessHoursKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['business-hours'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatBusinessHours<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['business-hours']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatBusinessHoursKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['business-hours'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatBusinessHourKey() {
  return ['api', '/api/v1/livechat/business-hour'] as const
}

export function useGetApiV1LivechatBusinessHour<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['business-hour']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatBusinessHourKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['business-hour'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatBusinessHour<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['business-hour']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatBusinessHourKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['business-hour'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatBusinessHoursRemoveKey() {
  return ['api', '/api/v1/livechat/business-hours.remove', 'POST'] as const
}

export function usePostApiV1LivechatBusinessHoursRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.remove']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatBusinessHoursRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['business-hours.remove'].post(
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

export function getPostApiV1LivechatBusinessHoursSaveKey() {
  return ['api', '/api/v1/livechat/business-hours.save', 'POST'] as const
}

export function usePostApiV1LivechatBusinessHoursSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.save']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.save']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatBusinessHoursSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.save']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['business-hours.save'].post(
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

export function getGetApiV1LivechatAnalyticsDashboardsConversationTotalizersKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversation-totalizers', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsConversationTotalizers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationTotalizersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversation-totalizers'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsConversationTotalizers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationTotalizersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversation-totalizers'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    keyArgs,
  ] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['agents-productivity-totalizers'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['agents-productivity-totalizers'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsChatsTotalizersKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/chats-totalizers', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsChatsTotalizers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChatsTotalizersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['chats-totalizers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsChatsTotalizers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChatsTotalizersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['chats-totalizers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsProductivityTotalizersKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/productivity-totalizers', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsProductivityTotalizers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsProductivityTotalizersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['productivity-totalizers'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsProductivityTotalizers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsProductivityTotalizersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['productivity-totalizers'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsChartsChatsKey(
  options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/charts/chats', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsChartsChats<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts.chats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsChartsChats<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsChatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts.chats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsChartsChatsPerAgent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts['chats-per-agent'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsChartsChatsPerAgent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts['chats-per-agent'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsChartsAgentsStatusKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/charts/agents-status', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsChartsAgentsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsAgentsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts['agents-status'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsChartsAgentsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsAgentsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts['agents-status'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    keyArgs,
  ] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts['chats-per-department'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts['chats-per-department'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsChartsTimingsKey(
  options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/charts/timings', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsChartsTimings<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsTimingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts.timings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsChartsTimings<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsChartsTimingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards.charts.timings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatLivechatAnalyticsDashboardsChartsDataKey(
  options: Parameters<
    (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/livechat/analytics/dashboards/charts-data', keyArgs] as const
}

export function useGetApiV1LivechatLivechatAnalyticsDashboardsChartsData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatLivechatAnalyticsDashboardsChartsDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.livechat.analytics.dashboards['charts-data'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatLivechatAnalyticsDashboardsChartsData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatLivechatAnalyticsDashboardsChartsDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.livechat.analytics.dashboards['charts-data'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatInquiriesListKey(
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/inquiries.list', keyArgs] as const
}

export function useGetApiV1LivechatInquiriesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatInquiriesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['inquiries.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatInquiriesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatInquiriesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['inquiries.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatInquiriesTakeKey() {
  return ['api', '/api/v1/livechat/inquiries.take', 'POST'] as const
}

export function usePostApiV1LivechatInquiriesTake<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.take']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.take']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatInquiriesTakeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.take']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['inquiries.take'].post(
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

export function getGetApiV1LivechatInquiriesQueuedForUserKey(
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/inquiries.queuedForUser', keyArgs] as const
}

export function useGetApiV1LivechatInquiriesQueuedForUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatInquiriesQueuedForUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['inquiries.queuedForUser'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatInquiriesQueuedForUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatInquiriesQueuedForUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['inquiries.queuedForUser'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatInquiriesGetOneKey(
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/inquiries.getOne', keyArgs] as const
}

export function useGetApiV1LivechatInquiriesGetOne<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatInquiriesGetOneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['inquiries.getOne'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatInquiriesGetOne<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatInquiriesGetOneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['inquiries.getOne'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1LivechatInquirySetSLAKey() {
  return ['api', '/api/v1/livechat/inquiry.setSLA', 'PUT'] as const
}

export function usePutApiV1LivechatInquirySetSLA<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1LivechatInquirySetSLAKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['inquiry.setSLA'].put(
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

export function getPostApiV1LivechatInquiriesReturnAsInquiryKey() {
  return ['api', '/api/v1/livechat/inquiries.returnAsInquiry', 'POST'] as const
}

export function usePostApiV1LivechatInquiriesReturnAsInquiry<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatInquiriesReturnAsInquiryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>[1]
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
              (typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']
            >[0]
            options: Parameters<
              (typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['inquiries.returnAsInquiry'].post(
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

export function getGetApiV1LivechatIntegrationsSettingsKey() {
  return ['api', '/api/v1/livechat/integrations.settings'] as const
}

export function useGetApiV1LivechatIntegrationsSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['integrations.settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatIntegrationsSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['integrations.settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatIntegrationsSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['integrations.settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatIntegrationsSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['integrations.settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatQueueKey(
  options: Parameters<typeof client.api.v1.livechat.queue.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/queue', keyArgs] as const
}

export function useGetApiV1LivechatQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.queue.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatQueueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.queue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.queue.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatQueueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.queue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatSmsIncomingServiceKey() {
  return ['api', '/api/v1/livechat/sms-incoming/{service}', 'POST'] as const
}

export function usePostApiV1LivechatSmsIncomingService<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['sms-incoming']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatSmsIncomingServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['sms-incoming'](params).post(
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

export function getGetApiV1LivechatConfigRoutingKey() {
  return ['api', '/api/v1/livechat/config/routing'] as const
}

export function useGetApiV1LivechatConfigRouting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.config.routing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatConfigRoutingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.config.routing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatConfigRouting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.config.routing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatConfigRoutingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.config.routing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatTriggersKey(
  options: Parameters<typeof client.api.v1.livechat.triggers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/triggers', keyArgs] as const
}

export function useGetApiV1LivechatTriggers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.triggers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTriggersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatTriggers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.triggers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTriggersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatTriggersKey() {
  return ['api', '/api/v1/livechat/triggers', 'POST'] as const
}

export function usePostApiV1LivechatTriggers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.triggers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.triggers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.livechat.triggers.post>[0]
      options: Parameters<typeof client.api.v1.livechat.triggers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.triggers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.livechat.triggers.post>[0]
        options: Parameters<typeof client.api.v1.livechat.triggers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.livechat.triggers.post>[0]
            options: Parameters<typeof client.api.v1.livechat.triggers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.triggers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatTriggersIdKey(
  params: Parameters<typeof client.api.v1.livechat.triggers>[0],
) {
  return ['api', '/api/v1/livechat/triggers/{_id}', params] as const
}

export function useGetApiV1LivechatTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.triggers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTriggersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.triggers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.triggers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTriggersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.triggers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1LivechatTriggersIdKey() {
  return ['api', '/api/v1/livechat/triggers/{_id}', 'DELETE'] as const
}

export function useDeleteApiV1LivechatTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.triggers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LivechatTriggersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .triggers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LivechatTriggersExternalServiceTestKey() {
  return ['api', '/api/v1/livechat/triggers/external-service/test', 'POST'] as const
}

export function usePostApiV1LivechatTriggersExternalServiceTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.triggers)['external-service']['test']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.triggers)['external-service']['test']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
      >[0]
      options: Parameters<
        (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatTriggersExternalServiceTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1.livechat.triggers)['external-service']['test']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
        >[0]
        options: Parameters<
          (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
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
              (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
            >[0]
            options: Parameters<
              (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.triggers['external-service'].test.post(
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

export function getGetApiV1LivechatMonitorsKey(
  options: Parameters<typeof client.api.v1.livechat.monitors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/monitors', keyArgs] as const
}

export function useGetApiV1LivechatMonitors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.monitors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatMonitorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatMonitors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.monitors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatMonitorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatMonitorsUsernameKey(
  params: Parameters<typeof client.api.v1.livechat.monitors>[0],
) {
  return ['api', '/api/v1/livechat/monitors/{username}', params] as const
}

export function useGetApiV1LivechatMonitorsUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.monitors>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.monitors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatMonitorsUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.monitors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatMonitorsUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.monitors>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.monitors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatMonitorsUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.monitors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatMonitorsDeleteKey() {
  return ['api', '/api/v1/livechat/monitors.delete', 'POST'] as const
}

export function usePostApiV1LivechatMonitorsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatMonitorsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['monitors.delete'].post(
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

export function getPostApiV1LivechatMonitorsCreateKey() {
  return ['api', '/api/v1/livechat/monitors.create', 'POST'] as const
}

export function usePostApiV1LivechatMonitorsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatMonitorsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['monitors.create'].post(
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

export function getGetApiV1LivechatPrioritiesKey(
  options: Parameters<typeof client.api.v1.livechat.priorities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/priorities', keyArgs] as const
}

export function useGetApiV1LivechatPriorities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.priorities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatPrioritiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.priorities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatPriorities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.priorities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatPrioritiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.priorities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatPrioritiesPriorityIdKey(
  params: Parameters<typeof client.api.v1.livechat.priorities>[0],
) {
  return ['api', '/api/v1/livechat/priorities/{priorityId}', params] as const
}

export function useGetApiV1LivechatPrioritiesPriorityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.priorities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatPrioritiesPriorityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.priorities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatPrioritiesPriorityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.priorities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatPrioritiesPriorityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.priorities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1LivechatPrioritiesPriorityIdKey() {
  return ['api', '/api/v1/livechat/priorities/{priorityId}', 'PUT'] as const
}

export function usePutApiV1LivechatPrioritiesPriorityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.priorities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1LivechatPrioritiesPriorityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .priorities(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatPrioritiesResetKey() {
  return ['api', '/api/v1/livechat/priorities.reset'] as const
}

export function useGetApiV1LivechatPrioritiesReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatPrioritiesResetKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['priorities.reset'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatPrioritiesReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatPrioritiesResetKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['priorities.reset'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatPrioritiesResetKey() {
  return ['api', '/api/v1/livechat/priorities.reset', 'POST'] as const
}

export function usePostApiV1LivechatPrioritiesReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatPrioritiesResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['priorities.reset'].post(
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

export function getGetApiV1LivechatTagsKey(
  options: Parameters<typeof client.api.v1.livechat.tags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/tags', keyArgs] as const
}

export function useGetApiV1LivechatTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatTagsTagIdKey(
  params: Parameters<typeof client.api.v1.livechat.tags>[0],
) {
  return ['api', '/api/v1/livechat/tags/{tagId}', params] as const
}

export function useGetApiV1LivechatTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.tags>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTagsTagIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.tags>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatTagsTagIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatTagsDeleteKey() {
  return ['api', '/api/v1/livechat/tags.delete', 'POST'] as const
}

export function usePostApiV1LivechatTagsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatTagsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['tags.delete'].post(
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

export function getPostApiV1LivechatTagsSaveKey() {
  return ['api', '/api/v1/livechat/tags.save', 'POST'] as const
}

export function usePostApiV1LivechatTagsSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.save']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.save']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatTagsSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.save']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['tags.save'].post(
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

export function getGetApiV1LivechatUnitsKey(
  options: Parameters<typeof client.api.v1.livechat.units.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/units', keyArgs] as const
}

export function useGetApiV1LivechatUnits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.units.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.units.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatUnits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.units.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.units.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatUnitsKey() {
  return ['api', '/api/v1/livechat/units', 'POST'] as const
}

export function usePostApiV1LivechatUnits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.units.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.units.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.livechat.units.post>[0]
      options: Parameters<typeof client.api.v1.livechat.units.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatUnitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.units.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.livechat.units.post>[0]
        options: Parameters<typeof client.api.v1.livechat.units.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.livechat.units.post>[0]
            options: Parameters<typeof client.api.v1.livechat.units.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.units.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatUnitsIdKey(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
) {
  return ['api', '/api/v1/livechat/units/{id}', params] as const
}

export function useGetApiV1LivechatUnitsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.units(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatUnitsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.units(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatUnitsIdKey() {
  return ['api', '/api/v1/livechat/units/{id}', 'POST'] as const
}

export function usePostApiV1LivechatUnitsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatUnitsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .units(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1LivechatUnitsIdKey() {
  return ['api', '/api/v1/livechat/units/{id}', 'DELETE'] as const
}

export function useDeleteApiV1LivechatUnitsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LivechatUnitsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .units(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatUnitsUnitIdMonitorsKey(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
) {
  return ['api', '/api/v1/livechat/units/{unitId}/monitors', params] as const
}

export function useGetApiV1LivechatUnitsUnitIdMonitors<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsUnitIdMonitorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .units(params)
          .monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatUnitsUnitIdMonitors<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsUnitIdMonitorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .units(params)
          .monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatUnitsUnitIdDepartmentsAvailableKey(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/units/{unitId}/departments/available', params, keyArgs] as const
}

export function useGetApiV1LivechatUnitsUnitIdDepartmentsAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsUnitIdDepartmentsAvailableKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .units(params)
          .departments.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatUnitsUnitIdDepartmentsAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsUnitIdDepartmentsAvailableKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .units(params)
          .departments.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatUnitsUnitIdDepartmentsKey(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/units/{unitId}/departments', params, keyArgs] as const
}

export function useGetApiV1LivechatUnitsUnitIdDepartments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsUnitIdDepartmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .units(params)
          .departments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatUnitsUnitIdDepartments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatUnitsUnitIdDepartmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat
          .units(params)
          .departments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsConversationsByStatusKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversations-by-status', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsConversationsByStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsByStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-status'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsConversationsByStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsByStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-status'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsConversationsByDepartmentKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    keyArgs,
  ] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsConversationsByDepartment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsByDepartmentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-department'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsConversationsByDepartment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsByDepartmentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-department'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsConversationsByTagsKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversations-by-tags', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsConversationsByTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsByTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-tags'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsConversationsByTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsByTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-tags'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsConversationsByAgentKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversations-by-agent', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsConversationsByAgent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsByAgentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-agent'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsConversationsByAgent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsByAgentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-agent'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatAnalyticsDashboardsConversationsBySourceKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversations-by-source', keyArgs] as const
}

export function useGetApiV1LivechatAnalyticsDashboardsConversationsBySource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsBySourceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-source'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatAnalyticsDashboardsConversationsBySource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatAnalyticsDashboardsConversationsBySourceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat.analytics.dashboards['conversations-by-source'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatSlaKey(
  options: Parameters<typeof client.api.v1.livechat.sla.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/sla', keyArgs] as const
}

export function useGetApiV1LivechatSla<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.sla.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatSlaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.sla.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatSla<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.livechat.sla.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatSlaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.sla.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatSlaKey() {
  return ['api', '/api/v1/livechat/sla', 'POST'] as const
}

export function usePostApiV1LivechatSla<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.sla.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.sla.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.livechat.sla.post>[0]
      options: Parameters<typeof client.api.v1.livechat.sla.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatSlaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.livechat.sla.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.livechat.sla.post>[0]
        options: Parameters<typeof client.api.v1.livechat.sla.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.livechat.sla.post>[0]
            options: Parameters<typeof client.api.v1.livechat.sla.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.sla.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatSlaSlaIdKey(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
) {
  return ['api', '/api/v1/livechat/sla/{slaId}', params] as const
}

export function useGetApiV1LivechatSlaSlaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatSlaSlaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.sla(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatSlaSlaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatSlaSlaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.sla(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1LivechatSlaSlaIdKey() {
  return ['api', '/api/v1/livechat/sla/{slaId}', 'PUT'] as const
}

export function usePutApiV1LivechatSlaSlaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1LivechatSlaSlaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.sla(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1LivechatSlaSlaIdKey() {
  return ['api', '/api/v1/livechat/sla/{slaId}', 'DELETE'] as const
}

export function useDeleteApiV1LivechatSlaSlaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LivechatSlaSlaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .sla(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LivechatVisitorKey() {
  return ['api', '/api/v1/livechat/visitor', 'POST'] as const
}

export function usePostApiV1LivechatVisitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.visitor.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.visitor.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.livechat.visitor.post>[0]
      options?: Parameters<typeof client.api.v1.livechat.visitor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatVisitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.visitor.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.livechat.visitor.post>[0]
        options?: Parameters<typeof client.api.v1.livechat.visitor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.livechat.visitor.post>[0]
            options?: Parameters<typeof client.api.v1.livechat.visitor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.visitor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatVisitorTokenKey(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
) {
  return ['api', '/api/v1/livechat/visitor/{token}', params] as const
}

export function useGetApiV1LivechatVisitorToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.visitor(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatVisitorToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.visitor(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1LivechatVisitorTokenKey() {
  return ['api', '/api/v1/livechat/visitor/{token}', 'DELETE'] as const
}

export function useDeleteApiV1LivechatVisitorToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LivechatVisitorTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .visitor(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatVisitorsInfoKey(
  options: Parameters<(typeof client.api.v1.livechat)['visitors.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/visitors.info', keyArgs] as const
}

export function useGetApiV1LivechatVisitorsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['visitors.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['visitors.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatVisitorsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['visitors.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['visitors.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatVisitorTokenRoomKey(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
) {
  return ['api', '/api/v1/livechat/visitor/{token}/room', params] as const
}

export function useGetApiV1LivechatVisitorTokenRoom<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorTokenRoomKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.visitor(params).room.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatVisitorTokenRoom<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorTokenRoomKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.visitor(params).room.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatVisitorsSearchKey(
  options: Parameters<(typeof client.api.v1.livechat)['visitors.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/visitors.search', keyArgs] as const
}

export function useGetApiV1LivechatVisitorsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['visitors.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['visitors.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatVisitorsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['visitors.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['visitors.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatVisitorsPagesVisitedRoomIdKey(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.pagesVisited']>[0],
) {
  return ['api', '/api/v1/livechat/visitors.pagesVisited/{roomId}', params] as const
}

export function useGetApiV1LivechatVisitorsPagesVisitedRoomId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.pagesVisited']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsPagesVisitedRoomIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['visitors.pagesVisited'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatVisitorsPagesVisitedRoomId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.pagesVisited']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsPagesVisitedRoomIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['visitors.pagesVisited'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdKey(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/visitors.chatHistory/room/{roomId}/visitor/{visitorId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdKey(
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
            ReturnType<
              ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['visitors.chatHistory']
          .room(params)
          .visitor(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdKey(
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
            ReturnType<
              ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['visitors.chatHistory']
          .room(params)
          .visitor(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdKey(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/visitors.searchChats/room/{roomId}/visitor/{visitorId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdKey(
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
            ReturnType<
              ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['visitors.searchChats']
          .room(params)
          .visitor(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdKey(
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
            ReturnType<
              ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat['visitors.searchChats']
          .room(params)
          .visitor(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LivechatVisitorsAutocompleteKey(
  options: Parameters<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/visitors.autocomplete', keyArgs] as const
}

export function useGetApiV1LivechatVisitorsAutocomplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsAutocompleteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['visitors.autocomplete'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatVisitorsAutocomplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatVisitorsAutocompleteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['visitors.autocomplete'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatVisitorStatusKey() {
  return ['api', '/api/v1/livechat/visitor.status', 'POST'] as const
}

export function usePostApiV1LivechatVisitorStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitor.status']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitor.status']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatVisitorStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['visitor.status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[0]
        options?: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[0]
            options?: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['visitor.status'].post(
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

export function getGetApiV1CannedResponsesKey(
  options: Parameters<(typeof client.api.v1)['canned-responses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canned-responses', keyArgs] as const
}

export function useGetApiV1CannedResponses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['canned-responses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CannedResponsesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['canned-responses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CannedResponses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['canned-responses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CannedResponsesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['canned-responses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CannedResponsesKey() {
  return ['api', '/api/v1/canned-responses', 'POST'] as const
}

export function usePostApiV1CannedResponses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['canned-responses']['post']>[0]
      options: Parameters<(typeof client.api.v1)['canned-responses']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CannedResponsesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['canned-responses']['post']>[0]
        options: Parameters<(typeof client.api.v1)['canned-responses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['canned-responses']['post']>[0]
            options: Parameters<(typeof client.api.v1)['canned-responses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['canned-responses'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CannedResponsesGetKey() {
  return ['api', '/api/v1/canned-responses.get'] as const
}

export function useGetApiV1CannedResponsesGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['canned-responses.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CannedResponsesGetKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['canned-responses.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CannedResponsesGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['canned-responses.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CannedResponsesGetKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['canned-responses.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CannedResponsesIdKey(
  params: Parameters<(typeof client.api.v1)['canned-responses']>[0],
) {
  return ['api', '/api/v1/canned-responses/{_id}', params] as const
}

export function useGetApiV1CannedResponsesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['canned-responses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CannedResponsesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['canned-responses'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CannedResponsesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['canned-responses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CannedResponsesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['canned-responses'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1CannedResponsesIdKey() {
  return ['api', '/api/v1/canned-responses/{_id}', 'DELETE'] as const
}

export function useDeleteApiV1CannedResponsesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['canned-responses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CannedResponsesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['canned-responses'](params).delete(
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

export function getPostApiV1LivechatMessageKey() {
  return ['api', '/api/v1/livechat/message', 'POST'] as const
}

export function usePostApiV1LivechatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.message.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.message.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.livechat.message.post>[0]
      options?: Parameters<typeof client.api.v1.livechat.message.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.message.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.livechat.message.post>[0]
        options?: Parameters<typeof client.api.v1.livechat.message.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.livechat.message.post>[0]
            options?: Parameters<typeof client.api.v1.livechat.message.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.message.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LivechatMessagesKey() {
  return ['api', '/api/v1/livechat/messages', 'POST'] as const
}

export function usePostApiV1LivechatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.messages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.messages.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.livechat.messages.post>[0]
      options: Parameters<typeof client.api.v1.livechat.messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.livechat.messages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.livechat.messages.post>[0]
        options: Parameters<typeof client.api.v1.livechat.messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.livechat.messages.post>[0]
            options: Parameters<typeof client.api.v1.livechat.messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat.messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatMessageIdKey(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.message>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/message/{_id}', params, keyArgs] as const
}

export function useGetApiV1LivechatMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.message>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatMessageIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.message(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat.message>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatMessageIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat.message(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1LivechatMessageIdKey() {
  return ['api', '/api/v1/livechat/message/{_id}', 'PUT'] as const
}

export function usePutApiV1LivechatMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1LivechatMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .message(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1LivechatMessageIdKey() {
  return ['api', '/api/v1/livechat/message/{_id}', 'DELETE'] as const
}

export function useDeleteApiV1LivechatMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LivechatMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat
          .message(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LivechatMessagesHistoryRidKey(
  params: Parameters<(typeof client.api.v1.livechat)['messages.history']>[0],
  options: Parameters<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/messages.history/{rid}', params, keyArgs] as const
}

export function useGetApiV1LivechatMessagesHistoryRid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['messages.history']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatMessagesHistoryRidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['messages.history'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatMessagesHistoryRid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['messages.history']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatMessagesHistoryRidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.livechat['messages.history'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LivechatOfflineMessageKey() {
  return ['api', '/api/v1/livechat/offline.message', 'POST'] as const
}

export function usePostApiV1LivechatOfflineMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['offline.message']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['offline.message']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatOfflineMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['offline.message']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[0]
        options?: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[0]
            options?: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['offline.message'].post(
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

export function getGetApiV1LivechatRidMessagesKey(
  params: Parameters<typeof client.api.v1.livechat>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/{rid}/messages', params, keyArgs] as const
}

export function useGetApiV1LivechatRidMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRidMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LivechatRidMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.livechat>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LivechatRidMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.livechat(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1OmnichannelIntegrationsKey() {
  return ['api', '/api/v1/omnichannel/integrations', 'POST'] as const
}

export function usePostApiV1OmnichannelIntegrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.integrations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.omnichannel.integrations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.omnichannel.integrations.post>[0]
      options: Parameters<typeof client.api.v1.omnichannel.integrations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OmnichannelIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.omnichannel.integrations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.omnichannel.integrations.post>[0]
        options: Parameters<typeof client.api.v1.omnichannel.integrations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.omnichannel.integrations.post>[0]
            options: Parameters<typeof client.api.v1.omnichannel.integrations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.omnichannel.integrations.post(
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

export function getPostApiV1LivechatWebhookTestKey() {
  return ['api', '/api/v1/livechat/webhook.test', 'POST'] as const
}

export function usePostApiV1LivechatWebhookTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['webhook.test']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['webhook.test']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivechatWebhookTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.livechat)['webhook.test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[0]
        options: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[0]
            options: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.livechat['webhook.test'].post(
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
