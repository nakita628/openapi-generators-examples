import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBotsKey() {
  return ['bots'] as const
}

export function getGetBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
) {
  return [
    'bots',
    '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
          >['sessions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
        >['sessions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .bots(params)
          .botAliases(params2)
          .botLocales(params3)
          .sessions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
          >['sessions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
        >['sessions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .bots(params)
          .botAliases(params2)
          .botLocales(params3)
          .sessions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdKey() {
  return [
    'bots',
    '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}',
    'POST',
  ] as const
}

export function usePostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
          >['sessions']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['post']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
                >['sessions']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
                >['sessions']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botAliases(params2)
          .botLocales(params3)
          .sessions(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdKey() {
  return [
    'bots',
    '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}',
    'DELETE',
  ] as const
}

export function useDeleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
          >['sessions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['delete']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
                >['sessions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
                >['sessions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botAliases(params2)
          .botLocales(params3)
          .sessions(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextKey() {
  return [
    'bots',
    '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}/text',
    'POST',
  ] as const
}

export function usePostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdText<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
          >['sessions']
        >['text']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['text']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['text']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['text']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['text']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['text']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['text']['post']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
                >['sessions']
              >['text']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
                >['sessions']
              >['text']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botAliases(params2)
          .botLocales(params3)
          .sessions(params4)
          .text.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeKey() {
  return [
    'bots',
    '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}/utterance#Content-Type',
    'POST',
  ] as const
}

export function usePostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
          >['sessions']
        >['utterance#Content-Type']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['utterance#Content-Type']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['utterance#Content-Type']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['utterance#Content-Type']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
              >['sessions']
            >['utterance#Content-Type']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['utterance#Content-Type']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
            >['sessions']
          >['utterance#Content-Type']['post']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
                >['sessions']
              >['utterance#Content-Type']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
                >['sessions']
              >['utterance#Content-Type']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botAliases(params2)
          .botLocales(params3)
          .sessions(params4)
          ['utterance#Content-Type'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
