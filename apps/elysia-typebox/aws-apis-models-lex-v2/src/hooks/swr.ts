import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchcreate',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['batchcreate']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['batchcreate']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .customvocabulary.DEFAULT.batchcreate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchdelete',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['batchdelete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['batchdelete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .customvocabulary.DEFAULT.batchdelete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchupdate',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['batchupdate']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['batchupdate']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .customvocabulary.DEFAULT.batchupdate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexKey(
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

export function useGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/', 'PUT'] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['put']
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/', 'POST'] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsIndexKey() {
  return ['bots', '/bots/', 'PUT'] as const
}

export function usePutBotsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.bots.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bots.put>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.bots.put>[0]; options?: Parameters<typeof client.bots.put>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBotsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bots.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bots.put>[0]
        options?: Parameters<typeof client.bots.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bots.put>[0]
            options?: Parameters<typeof client.bots.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.bots.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsIndexKey() {
  return ['bots', '/bots/', 'POST'] as const
}

export function usePostBotsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.bots.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bots.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bots.post>[0]
      options?: Parameters<typeof client.bots.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bots.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bots.post>[0]
        options?: Parameters<typeof client.bots.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bots.post>[0]
            options?: Parameters<typeof client.bots.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsBotIdBotaliasesIndexKey() {
  return ['bots', '/bots/{botId}/botaliases/', 'PUT'] as const
}

export function usePutBotsBotIdBotaliasesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBotsBotIdBotaliasesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[0]
            options?: Parameters<ReturnType<typeof client.bots>['botaliases']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bots(params).botaliases.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotaliasesIndexKey() {
  return ['bots', '/bots/{botId}/botaliases/', 'POST'] as const
}

export function usePostBotsBotIdBotaliasesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotsBotIdBotaliasesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['botaliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bots>['botaliases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bots(params).botaliases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesIndexKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/botlocales/', 'PUT'] as const
}

export function usePutBotsBotIdBotversionsBotVersionBotlocalesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBotsBotIdBotversionsBotVersionBotlocalesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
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
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesIndexKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/botlocales/', 'POST'] as const
}

export function usePostBotsBotIdBotversionsBotVersionBotlocalesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotsBotIdBotversionsBotVersionBotlocalesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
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
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsIndexKey() {
  return ['bots', '/bots/{botId}/botversions/', 'PUT'] as const
}

export function usePutBotsBotIdBotversionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBotsBotIdBotversionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.bots>['botversions']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bots(params).botversions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsIndexKey() {
  return ['bots', '/bots/{botId}/botversions/', 'POST'] as const
}

export function usePostBotsBotIdBotversionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotsBotIdBotversionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['botversions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bots>['botversions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bots(params).botversions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutExportsIndexKey() {
  return ['exports', '/exports/', 'PUT'] as const
}

export function usePutExportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.put>[0]
      options?: Parameters<typeof client.exports.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutExportsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.put>[0]
        options?: Parameters<typeof client.exports.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.put>[0]
            options?: Parameters<typeof client.exports.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportsIndexKey() {
  return ['exports', '/exports/', 'POST'] as const
}

export function usePostExportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.post>[0]
      options?: Parameters<typeof client.exports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.post>[0]
        options?: Parameters<typeof client.exports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.post>[0]
            options?: Parameters<typeof client.exports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .intents.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .intents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPolicyResourceArnIndexKey(params: Parameters<typeof client.policy>[0]) {
  return ['policy', '/policy/{resourceArn}/', params] as const
}

export function useGetPolicyResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPolicyResourceArnIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPolicyResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPolicyResourceArnIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPolicyResourceArnIndexKey() {
  return ['policy', '/policy/{resourceArn}/', 'PUT'] as const
}

export function usePutPolicyResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.policy>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPolicyResourceArnIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.policy>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.policy>['put']>[0]
            options?: Parameters<ReturnType<typeof client.policy>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policy(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPolicyResourceArnIndexKey() {
  return ['policy', '/policy/{resourceArn}/', 'POST'] as const
}

export function usePostPolicyResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policy>['post']>[0]
        options?: Parameters<ReturnType<typeof client.policy>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPolicyResourceArnIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policy>['post']>[0]
        options?: Parameters<ReturnType<typeof client.policy>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.policy>['post']>[0]
            options?: Parameters<ReturnType<typeof client.policy>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policy(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePolicyResourceArnIndexKey() {
  return ['policy', '/policy/{resourceArn}/', 'DELETE'] as const
}

export function useDeletePolicyResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policy>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.policy>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.policy>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePolicyResourceArnIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.policy>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.policy>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.policy>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.policy>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policy(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPolicyResourceArnStatementsIndexKey() {
  return ['policy', '/policy/{resourceArn}/statements/', 'POST'] as const
}

export function usePostPolicyResourceArnStatementsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policy>['statements']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['statements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policy>['statements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.policy>['statements']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPolicyResourceArnStatementsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy>['statements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policy>['statements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.policy>['statements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.policy>['statements']['post']>[0]
            options?: Parameters<ReturnType<typeof client.policy>['statements']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policy(params).statements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .slots.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .slots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .slottypes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .slottypes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateuploadurlIndexKey() {
  return ['createuploadurl', '/createuploadurl/', 'POST'] as const
}

export function usePostCreateuploadurlIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.createuploadurl.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createuploadurl.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.createuploadurl.post>[0]
      options?: Parameters<typeof client.createuploadurl.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateuploadurlIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createuploadurl.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.createuploadurl.post>[0]
        options?: Parameters<typeof client.createuploadurl.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.createuploadurl.post>[0]
            options?: Parameters<typeof client.createuploadurl.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createuploadurl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdIndexKey(params: Parameters<typeof client.bots>[0]) {
  return ['bots', '/bots/{botId}/', params] as const
}

export function useGetBotsBotIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBotsBotIdIndexKey() {
  return ['bots', '/bots/{botId}/', 'PUT'] as const
}

export function usePutBotsBotIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['put']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBotsBotIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['put']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.bots>['put']>[0]
            options?: Parameters<ReturnType<typeof client.bots>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bots(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotsBotIdIndexKey() {
  return ['bots', '/bots/{botId}/', 'DELETE'] as const
}

export function useDeleteBotsBotIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBotsBotIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.bots>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bots>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bots(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdBotaliasesBotAliasIdIndexKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
) {
  return ['bots', '/bots/{botId}/botaliases/{botAliasId}/', params, params2] as const
}

export function useGetBotsBotIdBotaliasesBotAliasIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotaliasesBotAliasIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bots(params).botaliases(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdBotaliasesBotAliasIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotaliasesBotAliasIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bots(params).botaliases(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBotsBotIdBotaliasesBotAliasIdIndexKey() {
  return ['bots', '/bots/{botId}/botaliases/{botAliasId}/', 'PUT'] as const
}

export function usePutBotsBotIdBotaliasesBotAliasIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBotsBotIdBotaliasesBotAliasIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botaliases(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotsBotIdBotaliasesBotAliasIdIndexKey() {
  return ['bots', '/bots/{botId}/botaliases/{botAliasId}/', 'DELETE'] as const
}

export function useDeleteBotsBotIdBotaliasesBotAliasIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botaliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBotsBotIdBotaliasesBotAliasIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.bots>['botaliases']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botaliases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdBotversionsBotVersionIndexKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
) {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/', params, params2] as const
}

export function useGetBotsBotIdBotversionsBotVersionIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bots(params).botversions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdBotversionsBotVersionIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bots(params).botversions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBotsBotIdBotversionsBotVersionIndexKey() {
  return ['bots', '/bots/{botId}/botversions/{botVersion}/', 'DELETE'] as const
}

export function useDeleteBotsBotIdBotversionsBotVersionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBotsBotIdBotversionsBotVersionIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.bots>['botversions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .customvocabulary.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExportsExportIdIndexKey(params: Parameters<typeof client.exports>[0]) {
  return ['exports', '/exports/{exportId}/', params] as const
}

export function useGetExportsExportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportsExportIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.exports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportsExportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportsExportIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.exports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutExportsExportIdIndexKey() {
  return ['exports', '/exports/{exportId}/', 'PUT'] as const
}

export function usePutExportsExportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.exports>['put']>[0]
        options?: Parameters<ReturnType<typeof client.exports>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutExportsExportIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.exports>['put']>[0]
        options?: Parameters<ReturnType<typeof client.exports>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.exports>['put']>[0]
            options?: Parameters<ReturnType<typeof client.exports>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteExportsExportIdIndexKey() {
  return ['exports', '/exports/{exportId}/', 'DELETE'] as const
}

export function useDeleteExportsExportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.exports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.exports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteExportsExportIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.exports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.exports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.exports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.exports>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetImportsImportIdIndexKey(params: Parameters<typeof client.imports>[0]) {
  return ['imports', '/imports/{importId}/', params] as const
}

export function useGetImportsImportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.imports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.imports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImportsImportIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.imports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImportsImportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.imports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.imports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImportsImportIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.imports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteImportsImportIdIndexKey() {
  return ['imports', '/imports/{importId}/', 'DELETE'] as const
}

export function useDeleteImportsImportIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.imports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.imports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.imports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.imports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteImportsImportIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.imports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.imports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.imports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.imports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.imports>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.imports(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexKey(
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

export function useGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexKey(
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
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
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['intents']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexKey(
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['intents']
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
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['intents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePolicyResourceArnStatementsStatementIdIndexKey() {
  return ['policy', '/policy/{resourceArn}/statements/{statementId}/', 'DELETE'] as const
}

export function useDeletePolicyResourceArnStatementsStatementIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.policy>[0],
  params2: Parameters<ReturnType<typeof client.policy>['statements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.policy>['statements']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePolicyResourceArnStatementsStatementIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.policy>['statements']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.policy>['statements']>['delete']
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
              ReturnType<ReturnType<typeof client.policy>['statements']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.policy>['statements']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .policy(params)
          .statements(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexKey(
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

export function useGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['slots']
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
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .slots(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
                >['intents']
              >['slots']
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
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .slots(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
    'PUT',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .slots(params5)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
    'DELETE',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .intents(params4)
          .slots(params5)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexKey(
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

export function useGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexKey(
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']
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
          .botversions(params2)
          .botlocales(params3)
          .slottypes(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['slottypes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexKey(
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['slottypes']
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
          .botversions(params2)
          .botlocales(params3)
          .slottypes(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .slottypes(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>['slottypes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .slottypes(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotsBotIdUtterancesIndexKey() {
  return ['bots', '/bots/{botId}/utterances/', 'DELETE'] as const
}

export function useDeleteBotsBotIdUtterancesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['utterances']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['utterances']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBotsBotIdUtterancesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['utterances']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bots>['utterances']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bots(params).utterances.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexKey(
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

export function useGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexKey(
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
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
          .botversions(params2)
          .botlocales(params3)
          .botrecommendations(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
        >['botrecommendations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexKey(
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']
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
          .botversions(params2)
          .botlocales(params3)
          .botrecommendations(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/',
    'PUT',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .botrecommendations(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataKey(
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

export function useGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadata<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
      >['customvocabulary']['DEFAULT']['metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['metadata']['get']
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
          .botversions(params2)
          .botlocales(params3)
          .customvocabulary.DEFAULT.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadata<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
      >['customvocabulary']['DEFAULT']['metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
            >['customvocabulary']['DEFAULT']['metadata']['get']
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
          .botversions(params2)
          .botlocales(params3)
          .customvocabulary.DEFAULT.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBotsBotIdAggregatedutterancesIndexKey() {
  return ['bots', '/bots/{botId}/aggregatedutterances/', 'POST'] as const
}

export function usePostBotsBotIdAggregatedutterancesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['aggregatedutterances']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['aggregatedutterances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotsBotIdAggregatedutterancesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['aggregatedutterances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bots>['aggregatedutterances']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .aggregatedutterances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .botrecommendations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['botrecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .botrecommendations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBuiltinsLocalesLocaleIdIntentsIndexKey() {
  return ['builtins', '/builtins/locales/{localeId}/intents/', 'POST'] as const
}

export function usePostBuiltinsLocalesLocaleIdIntentsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['intents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.builtins.locales>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['intents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBuiltinsLocalesLocaleIdIntentsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['intents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.builtins.locales>['intents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.builtins
          .locales(params)
          .intents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBuiltinsLocalesLocaleIdSlottypesIndexKey() {
  return ['builtins', '/builtins/locales/{localeId}/slottypes/', 'POST'] as const
}

export function usePostBuiltinsLocalesLocaleIdSlottypesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['slottypes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.builtins.locales>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['slottypes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBuiltinsLocalesLocaleIdSlottypesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.builtins.locales>['slottypes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.builtins.locales>['slottypes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.builtins
          .locales(params)
          .slottypes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/list',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['botversions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['list']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['botversions']>['botlocales']
              >['customvocabulary']['DEFAULT']['list']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .customvocabulary.DEFAULT.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutImportsIndexKey() {
  return ['imports', '/imports/', 'PUT'] as const
}

export function usePutImportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.imports.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.imports.put>[0]
      options?: Parameters<typeof client.imports.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutImportsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.imports.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.imports.put>[0]
        options?: Parameters<typeof client.imports.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.imports.put>[0]
            options?: Parameters<typeof client.imports.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.imports.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostImportsIndexKey() {
  return ['imports', '/imports/', 'POST'] as const
}

export function usePostImportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.imports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.imports.post>[0]
      options?: Parameters<typeof client.imports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImportsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.imports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.imports.post>[0]
        options?: Parameters<typeof client.imports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.imports.post>[0]
            options?: Parameters<typeof client.imports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.imports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/intents',
    'POST',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .botrecommendations(params4)
          .intents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceARNKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceARN}', params] as const
}

export function useGetTagsResourceARN<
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
        ? getGetTagsResourceARNKey(params)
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

export function useImmutableGetTagsResourceARN<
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
        ? getGetTagsResourceARNKey(params)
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

export function getPostTagsResourceARNKey() {
  return ['tags', '/tags/{resourceARN}', 'POST'] as const
}

export function usePostTagsResourceARN<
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
  const swrKey = customKey ?? getPostTagsResourceARNKey()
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

export function getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/associatedtranscripts',
    'POST',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .botrecommendations(params4)
          .associatedtranscripts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationKey() {
  return [
    'bots',
    '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/stopbotrecommendation',
    'PUT',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .botversions(params2)
          .botlocales(params3)
          .botrecommendations(params4)
          .stopbotrecommendation.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
