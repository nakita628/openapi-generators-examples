import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBotKey() {
  return ['bot'] as const
}

export function getPostBotBotNameAliasBotAliasUserUserIdSessionKey() {
  return ['bot', '/bot/{botName}/alias/{botAlias}/user/{userId}/session', 'POST'] as const
}

export function usePostBotBotNameAliasBotAliasUserUserIdSession<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['session']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotBotNameAliasBotAliasUserUserIdSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['session']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['session']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['session']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bot(params)
          .alias(params2)
          .user(params3)
          .session.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotBotNameAliasBotAliasUserUserIdSessionKey() {
  return ['bot', '/bot/{botName}/alias/{botAlias}/user/{userId}/session', 'DELETE'] as const
}

export function useDeleteBotBotNameAliasBotAliasUserUserIdSession<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['session']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['session']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['session']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBotBotNameAliasBotAliasUserUserIdSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['session']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['session']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['session']['delete']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['session']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['session']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bot(params)
          .alias(params2)
          .user(params3)
          .session.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotBotNameAliasBotAliasUserUserIdSessionIndexKey(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bot',
    '/bot/{botName}/alias/{botAlias}/user/{userId}/session/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetBotBotNameAliasBotAliasUserUserIdSessionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotBotNameAliasBotAliasUserUserIdSessionIndexKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .bot(params)
          .alias(params2)
          .user(params3)
          .session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotBotNameAliasBotAliasUserUserIdSessionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotBotNameAliasBotAliasUserUserIdSessionIndexKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .bot(params)
          .alias(params2)
          .user(params3)
          .session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBotBotNameAliasBotAliasUserUserIdContentContentTypeKey() {
  return [
    'bot',
    '/bot/{botName}/alias/{botAlias}/user/{userId}/content#Content-Type',
    'POST',
  ] as const
}

export function usePostBotBotNameAliasBotAliasUserUserIdContentContentType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bot>['alias']>['user']
        >['content#Content-Type']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['content#Content-Type']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['content#Content-Type']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['content#Content-Type']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotBotNameAliasBotAliasUserUserIdContentContentTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['content#Content-Type']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['content#Content-Type']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['content#Content-Type']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['content#Content-Type']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['content#Content-Type']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bot(params)
          .alias(params2)
          .user(params3)
          ['content#Content-Type'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotBotNameAliasBotAliasUserUserIdTextKey() {
  return ['bot', '/bot/{botName}/alias/{botAlias}/user/{userId}/text', 'POST'] as const
}

export function usePostBotBotNameAliasBotAliasUserUserIdText<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotBotNameAliasBotAliasUserUserIdTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bot(params)
          .alias(params2)
          .user(params3)
          .text.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
