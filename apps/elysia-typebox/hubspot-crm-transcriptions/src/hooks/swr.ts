import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getPostCrmExtensionsCalling202609InboundCallKey() {
  return ['crm', '/crm/extensions/calling/2026-09/inbound-call', 'POST'] as const
}

export function usePostCrmExtensionsCalling202609InboundCall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>[0]
      options?: Parameters<
        (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExtensionsCalling202609InboundCallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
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
              (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09']['inbound-call'].post(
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

export function getPostCrmExtensionsCalling202609TranscriptsKey() {
  return ['crm', '/crm/extensions/calling/2026-09/transcripts', 'POST'] as const
}

export function usePostCrmExtensionsCalling202609Transcripts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']>[0]
      options?: Parameters<
        (typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExtensionsCalling202609TranscriptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']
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
              (typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'].transcripts.post(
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

export function getGetCrmExtensionsCalling202609TranscriptsTranscriptIdKey(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>[0],
) {
  return ['crm', '/crm/extensions/calling/2026-09/transcripts/{transcriptId}', params] as const
}

export function useGetCrmExtensionsCalling202609TranscriptsTranscriptId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCalling202609TranscriptsTranscriptIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.extensions.calling['2026-09']
          .transcripts(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExtensionsCalling202609TranscriptsTranscriptId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCalling202609TranscriptsTranscriptIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.extensions.calling['2026-09']
          .transcripts(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmExtensionsCalling202609TranscriptsTranscriptIdKey() {
  return ['crm', '/crm/extensions/calling/2026-09/transcripts/{transcriptId}', 'DELETE'] as const
}

export function useDeleteCrmExtensionsCalling202609TranscriptsTranscriptId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmExtensionsCalling202609TranscriptsTranscriptIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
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
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09']
          .transcripts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
