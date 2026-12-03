import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getBotsKey() {
  return ['bots'] as const
}

export function getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdQueryKey(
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

export function getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdQueryOptions<
  TData = Extract<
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdQueryKey>
  >({
    queryKey: getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .botAliases(params2)
        .botLocales(params3)
        .sessions(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId<
  TData = Extract<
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
  params: () => Parameters<typeof client.bots>[0],
  params2: () => Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<
            typeof getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
        >['sessions']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botAliases(params2)
        .botLocales(params3)
        .sessions(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bots>[0],
  params2: () => Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}',
    'DELETE',
  ] as const
}

export function getDeleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botAliases(params2)
        .botLocales(params3)
        .sessions(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bots>[0],
  params2: () => Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getDeleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}/text',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botAliases(params2)
        .botLocales(params3)
        .sessions(params4)
        .text.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdText<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bots>[0],
  params2: () => Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}/utterance#Content-Type',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botAliases(params2)
        .botLocales(params3)
        .sessions(params4)
        ['utterance#Content-Type'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentType<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bots>[0],
  params2: () => Parameters<ReturnType<typeof client.bots>['botAliases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botAliases']>['botLocales']>['sessions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPostBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
