import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getBotsKey() {
  return ['bots'] as const
}

export function getBuiltinsKey() {
  return ['builtins'] as const
}

export function getCreateuploadurlKey() {
  return ['createuploadurl'] as const
}

export function getExportsKey() {
  return ['exports'] as const
}

export function getImportsKey() {
  return ['imports'] as const
}

export function getPolicyKey() {
  return ['policy'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchcreate',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchcreate']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['customvocabulary']['DEFAULT']['batchcreate']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchcreate']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchcreate']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .customvocabulary.DEFAULT.batchcreate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchcreate']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['batchcreate']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['batchcreate']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['batchcreate']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchdelete',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchdelete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['customvocabulary']['DEFAULT']['batchdelete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchdelete']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchdelete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .customvocabulary.DEFAULT.batchdelete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchdelete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['batchdelete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['batchdelete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['batchdelete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchupdate',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchupdate']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['customvocabulary']['DEFAULT']['batchupdate']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchupdate']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchupdate']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .customvocabulary.DEFAULT.batchupdate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['batchupdate']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['batchupdate']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['batchupdate']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['batchupdate']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
    params,
    params2,
    params3,
  ] as const
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexQueryKey>
  >({
    queryKey: getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/', 'PUT'] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/', 'POST'] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
    'DELETE',
  ] as const
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsIndexMutationKey() {
  return ['bots', '/bots/', 'PUT'] as const
}

export function getPutBotsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bots.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bots.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bots.put>[0]
      options?: Parameters<typeof client.bots.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.bots.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bots.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bots.put>[0]
          options?: Parameters<typeof client.bots.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsIndexMutationKey() {
  return ['bots', '/bots/', 'POST'] as const
}

export function getPostBotsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bots.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bots.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bots.post>[0]
      options?: Parameters<typeof client.bots.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.bots.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bots.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bots.post>[0]
          options?: Parameters<typeof client.bots.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotaliasesIndexMutationKey() {
  return ['bots', '/bots/{botId}/botaliases/', 'PUT'] as const
}

export function getPutBotsBotIdBotaliasesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotIdBotaliasesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).botaliases.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotaliasesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotsBotIdBotaliasesIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotaliasesIndexMutationKey() {
  return ['bots', '/bots/{botId}/botaliases/', 'POST'] as const
}

export function getPostBotsBotIdBotaliasesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsBotIdBotaliasesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).botaliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotaliasesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotsBotIdBotaliasesIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesIndexMutationKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/botlocales/', 'PUT'] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotIdBotversionsBotVersionBotlocalesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotsBotIdBotversionsBotVersionBotlocalesIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesIndexMutationKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/botlocales/', 'POST'] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsBotIdBotversionsBotVersionBotlocalesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotsBotIdBotversionsBotVersionBotlocalesIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsIndexMutationKey() {
  return ['bots', '/bots/{botId}/botversions/', 'PUT'] as const
}

export function getPutBotsBotIdBotversionsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotIdBotversionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).botversions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotsBotIdBotversionsIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsIndexMutationKey() {
  return ['bots', '/bots/{botId}/botversions/', 'POST'] as const
}

export function getPostBotsBotIdBotversionsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsBotIdBotversionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).botversions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotsBotIdBotversionsIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutExportsIndexMutationKey() {
  return ['exports', '/exports/', 'PUT'] as const
}

export function getPutExportsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.put>[0]
      options?: Parameters<typeof client.exports.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExportsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.exports.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.exports.put>[0]
          options?: Parameters<typeof client.exports.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExportsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExportsIndexMutationKey() {
  return ['exports', '/exports/', 'POST'] as const
}

export function getPostExportsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.post>[0]
      options?: Parameters<typeof client.exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.exports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.exports.post>[0]
          options?: Parameters<typeof client.exports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPolicyResourceArnIndexQueryKey(params: Parameters<typeof client.policy>[0]) {
  return ['policy', '/policy/{resourceArn}/', params] as const
}

export function getPolicyResourceArnIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policy>[0],
  options?: Parameters<ReturnType<typeof client.policy>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPolicyResourceArnIndexQueryKey>
  >({
    queryKey: getPolicyResourceArnIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePolicyResourceArnIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPolicyResourceArnIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPolicyResourceArnIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePolicyResourceArnIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPolicyResourceArnIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPolicyResourceArnIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPolicyResourceArnIndexMutationKey() {
  return ['policy', '/policy/{resourceArn}/', 'PUT'] as const
}

export function getPutPolicyResourceArnIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policy>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.policy>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.policy>['put']>[0]
      options?: Parameters<ReturnType<typeof client.policy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPolicyResourceArnIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPolicyResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policy>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.policy>['put']>[0]
          options?: Parameters<ReturnType<typeof client.policy>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPolicyResourceArnIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPolicyResourceArnIndexMutationKey() {
  return ['policy', '/policy/{resourceArn}/', 'POST'] as const
}

export function getPostPolicyResourceArnIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policy>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.policy>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.policy>['post']>[0]
      options?: Parameters<ReturnType<typeof client.policy>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPolicyResourceArnIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policy(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPolicyResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policy>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.policy>['post']>[0]
          options?: Parameters<ReturnType<typeof client.policy>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPolicyResourceArnIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePolicyResourceArnIndexMutationKey() {
  return ['policy', '/policy/{resourceArn}/', 'DELETE'] as const
}

export function getDeletePolicyResourceArnIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.policy>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.policy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePolicyResourceArnIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePolicyResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policy>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.policy>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.policy>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePolicyResourceArnIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPolicyResourceArnStatementsIndexMutationKey() {
  return ['policy', '/policy/{resourceArn}/statements/', 'POST'] as const
}

export function getPostPolicyResourceArnStatementsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policy>['statements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policy>['statements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.policy>['statements']['post']>[0]
      options?: Parameters<ReturnType<typeof client.policy>['statements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPolicyResourceArnStatementsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policy(params).statements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPolicyResourceArnStatementsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policy>['statements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policy>['statements']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.policy>['statements']['post']>[0]
          options?: Parameters<ReturnType<typeof client.policy>['statements']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPolicyResourceArnStatementsIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents(params4)
        .slots.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['slots']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['slots']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['slots']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents(params4)
        .slots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['slots']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['slots']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['slots']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .slottypes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['slottypes']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['slottypes']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .slottypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['slottypes']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['slottypes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateuploadurlIndexMutationKey() {
  return ['createuploadurl', '/createuploadurl/', 'POST'] as const
}

export function getPostCreateuploadurlIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createuploadurl.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createuploadurl.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.createuploadurl.post>[0]
      options?: Parameters<typeof client.createuploadurl.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateuploadurlIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createuploadurl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateuploadurlIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.createuploadurl.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.createuploadurl.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.createuploadurl.post>[0]
          options?: Parameters<typeof client.createuploadurl.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreateuploadurlIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdIndexQueryKey(params: Parameters<typeof client.bots>[0]) {
  return ['bots', '/bots/{botId}/', params] as const
}

export function getBotsBotIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: Parameters<ReturnType<typeof client.bots>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotIdIndexQueryKey>
  >({
    queryKey: getBotsBotIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBotsBotIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBotsBotIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBotsBotIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBotsBotIdIndexMutationKey() {
  return ['bots', '/bots/{botId}/', 'PUT'] as const
}

export function getPutBotsBotIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['put']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['put']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotsBotIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdIndexMutationKey() {
  return ['bots', '/bots/{botId}/', 'DELETE'] as const
}

export function getDeleteBotsBotIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bots>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bots>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotsBotIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdBotaliasesBotAliasIdIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
) {
  return ['bots', '/bots/{botId}/botaliases/{botAliasId}/', params, params2] as const
}

export function getBotsBotIdBotaliasesBotAliasIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotIdBotaliasesBotAliasIdIndexQueryKey>
  >({
    queryKey: getBotsBotIdBotaliasesBotAliasIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .botaliases(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdBotaliasesBotAliasIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdBotaliasesBotAliasIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotIdBotaliasesBotAliasIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotIdBotaliasesBotAliasIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdBotaliasesBotAliasIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotIdBotaliasesBotAliasIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotaliasesBotAliasIdIndexMutationKey() {
  return ['bots', '/bots/{botId}/botaliases/{botAliasId}/', 'PUT'] as const
}

export function getPutBotsBotIdBotaliasesBotAliasIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotIdBotaliasesBotAliasIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).botaliases(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotaliasesBotAliasIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotsBotIdBotaliasesBotAliasIdIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdBotaliasesBotAliasIdIndexMutationKey() {
  return ['bots', '/bots/{botId}/botaliases/{botAliasId}/', 'DELETE'] as const
}

export function getDeleteBotsBotIdBotaliasesBotAliasIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotIdBotaliasesBotAliasIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).botaliases(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdBotaliasesBotAliasIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotsBotIdBotaliasesBotAliasIdIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdBotversionsBotVersionIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
) {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/', params, params2] as const
}

export function getBotsBotIdBotversionsBotVersionIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotIdBotversionsBotVersionIndexQueryKey>
  >({
    queryKey: getBotsBotIdBotversionsBotVersionIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdBotversionsBotVersionIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdBotversionsBotVersionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotIdBotversionsBotVersionIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotIdBotversionsBotVersionIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdBotversionsBotVersionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotIdBotversionsBotVersionIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdBotversionsBotVersionIndexMutationKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/', 'DELETE'] as const
}

export function getDeleteBotsBotIdBotversionsBotVersionIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotIdBotversionsBotVersionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).botversions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdBotversionsBotVersionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotsBotIdBotversionsBotVersionIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary',
    'DELETE',
  ] as const
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['customvocabulary']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .customvocabulary.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExportsExportIdIndexQueryKey(params: Parameters<typeof client.exports>[0]) {
  return ['exports', '/exports/{exportId}/', params] as const
}

export function getExportsExportIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: Parameters<ReturnType<typeof client.exports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportsExportIdIndexQueryKey>
  >({
    queryKey: getExportsExportIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportsExportIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsExportIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportsExportIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportsExportIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsExportIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportsExportIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutExportsExportIdIndexMutationKey() {
  return ['exports', '/exports/{exportId}/', 'PUT'] as const
}

export function getPutExportsExportIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.exports>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.exports>['put']>[0]
      options?: Parameters<ReturnType<typeof client.exports>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExportsExportIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExportsExportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.exports>['put']>[0]
          options?: Parameters<ReturnType<typeof client.exports>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExportsExportIdIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteExportsExportIdIndexMutationKey() {
  return ['exports', '/exports/{exportId}/', 'DELETE'] as const
}

export function getDeleteExportsExportIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.exports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.exports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.exports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExportsExportIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExportsExportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.exports>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.exports>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteExportsExportIdIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImportsImportIdIndexQueryKey(params: Parameters<typeof client.imports>[0]) {
  return ['imports', '/imports/{importId}/', params] as const
}

export function getImportsImportIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.imports>[0],
  options?: Parameters<ReturnType<typeof client.imports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImportsImportIdIndexQueryKey>
  >({
    queryKey: getImportsImportIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .imports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useImportsImportIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.imports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImportsImportIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getImportsImportIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseImportsImportIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.imports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImportsImportIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getImportsImportIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteImportsImportIdIndexMutationKey() {
  return ['imports', '/imports/{importId}/', 'DELETE'] as const
}

export function getDeleteImportsImportIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.imports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.imports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.imports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImportsImportIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImportsImportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.imports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.imports>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.imports>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.imports>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteImportsImportIdIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
) {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexQueryKey
    >
  >({
    queryKey: getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
    'DELETE',
  ] as const
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePolicyResourceArnStatementsStatementIdIndexMutationKey() {
  return ['policy', '/policy/{resourceArn}/statements/{statementId}/', 'DELETE'] as const
}

export function getDeletePolicyResourceArnStatementsStatementIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policy>[0],
  params2: Parameters<ReturnType<typeof client.policy>['statements']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePolicyResourceArnStatementsStatementIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policy(params).statements(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePolicyResourceArnStatementsStatementIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policy>[0],
  params2: Parameters<ReturnType<typeof client.policy>['statements']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.policy>['statements']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePolicyResourceArnStatementsStatementIdIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
    >['slots']
  >[0],
) {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
    >['slots']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']
      >['slots']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['slots']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexQueryKey
    >
  >({
    queryKey:
      getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents(params4)
        .slots(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
    >['slots']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                  >['intents']
                >['slots']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
    >['slots']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                  >['intents']
                >['slots']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['intents']
        >['slots']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
    >['slots']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['slots']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents(params4)
        .slots(params5)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
    >['slots']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                  >['intents']
                >['slots']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['slots']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['slots']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
    'DELETE',
  ] as const
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
    >['slots']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
            >['slots']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .intents(params4)
        .slots(params5)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['intents']
          >['slots']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
    >['slots']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                  >['intents']
                >['slots']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['slots']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['slots']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
) {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
      >['slottypes']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['slottypes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexQueryKey
    >
  >({
    queryKey: getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .slottypes(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['slottypes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['slottypes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['slottypes']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .slottypes(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['slottypes']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
    'DELETE',
  ] as const
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['slottypes']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .slottypes(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['slottypes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['slottypes']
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdUtterancesIndexMutationKey() {
  return ['bots', '/bots/{botId}/utterances/', 'DELETE'] as const
}

export function getDeleteBotsBotIdUtterancesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['utterances']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['utterances']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotIdUtterancesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).utterances.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdUtterancesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['utterances']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['utterances']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotsBotIdUtterancesIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
) {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
      >['botrecommendations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['botrecommendations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexQueryKey
    >
  >({
    queryKey:
      getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .botrecommendations(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['botrecommendations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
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
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['botrecommendations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['botrecommendations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .botrecommendations(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['botrecommendations']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/metadata',
    params,
    params2,
    params3,
  ] as const
}

export function getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['customvocabulary']['DEFAULT']['metadata']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['customvocabulary']['DEFAULT']['metadata']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataQueryKey
    >
  >({
    queryKey:
      getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .customvocabulary.DEFAULT.metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['metadata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
      >['customvocabulary']['DEFAULT']['metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['metadata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
      >['customvocabulary']['DEFAULT']['metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBotsBotIdAggregatedutterancesIndexMutationKey() {
  return ['bots', '/bots/{botId}/aggregatedutterances/', 'POST'] as const
}

export function getPostBotsBotIdAggregatedutterancesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['aggregatedutterances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['aggregatedutterances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsBotIdAggregatedutterancesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).aggregatedutterances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdAggregatedutterancesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['aggregatedutterances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['aggregatedutterances']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotsBotIdAggregatedutterancesIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .botrecommendations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['botrecommendations']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['botrecommendations']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .botrecommendations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['botrecommendations']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['botrecommendations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBuiltinsLocalesLocaleIdIntentsIndexMutationKey() {
  return ['builtins', '/builtins/locales/{localeId}/intents/', 'POST'] as const
}

export function getPostBuiltinsLocalesLocaleIdIntentsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['intents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.builtins.locales>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['intents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBuiltinsLocalesLocaleIdIntentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.builtins.locales(params).intents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBuiltinsLocalesLocaleIdIntentsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['intents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.builtins.locales>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['intents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[0]
          options?: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBuiltinsLocalesLocaleIdIntentsIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBuiltinsLocalesLocaleIdSlottypesIndexMutationKey() {
  return ['builtins', '/builtins/locales/{localeId}/slottypes/', 'POST'] as const
}

export function getPostBuiltinsLocalesLocaleIdSlottypesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['slottypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.builtins.locales>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['slottypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBuiltinsLocalesLocaleIdSlottypesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.builtins.locales(params).slottypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBuiltinsLocalesLocaleIdSlottypesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['slottypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.builtins.locales>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['slottypes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBuiltinsLocalesLocaleIdSlottypesIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/list',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['list']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['customvocabulary']['DEFAULT']['list']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['list']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['list']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .customvocabulary.DEFAULT.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['customvocabulary']['DEFAULT']['list']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['list']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['list']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['list']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutImportsIndexMutationKey() {
  return ['imports', '/imports/', 'PUT'] as const
}

export function getPutImportsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.imports.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.imports.put>[0]
      options?: Parameters<typeof client.imports.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutImportsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutImportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.imports.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.imports.put>[0]
          options?: Parameters<typeof client.imports.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutImportsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImportsIndexMutationKey() {
  return ['imports', '/imports/', 'POST'] as const
}

export function getPostImportsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.imports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.imports.post>[0]
      options?: Parameters<typeof client.imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.imports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.imports.post>[0]
          options?: Parameters<typeof client.imports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImportsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/intents',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['intents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['botrecommendations']
          >['intents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['intents']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['intents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .botrecommendations(params4)
        .intents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['intents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['botrecommendations']
              >['intents']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
            >['intents']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
            >['intents']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsResourceARNQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceARN}', params] as const
}

export function getTagsResourceARNQueryOptions<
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
    ReturnType<typeof getTagsResourceARNQueryKey>
  >({
    queryKey: getTagsResourceARNQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceARN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceARNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceARNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceARN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceARNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceARNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceARNMutationKey() {
  return ['tags', '/tags/{resourceARN}', 'POST'] as const
}

export function getPostTagsResourceARNMutationOptions<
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
    mutationKey: getPostTagsResourceARNMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceARN<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceARNMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/associatedtranscripts',
    'POST',
  ] as const
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['associatedtranscripts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['botrecommendations']
          >['associatedtranscripts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['associatedtranscripts']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['associatedtranscripts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .botrecommendations(params4)
        .associatedtranscripts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscripts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['associatedtranscripts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['botrecommendations']
              >['associatedtranscripts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
            >['associatedtranscripts']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
            >['associatedtranscripts']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationMutationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/stopbotrecommendation',
    'PUT',
  ] as const
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['stopbotrecommendation']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['botrecommendations']
          >['stopbotrecommendation']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['stopbotrecommendation']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['stopbotrecommendation']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .botversions(params2)
        .botlocales(params3)
        .botrecommendations(params4)
        .stopbotrecommendation.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
          >['botrecommendations']
        >['stopbotrecommendation']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
    >['botrecommendations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['botrecommendations']
              >['stopbotrecommendation']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
            >['stopbotrecommendation']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
            >['stopbotrecommendation']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
