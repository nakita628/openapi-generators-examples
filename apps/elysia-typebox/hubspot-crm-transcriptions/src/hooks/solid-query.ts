import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getPostCrmExtensionsCalling202609InboundCallMutationKey() {
  return ['crm', '/crm/extensions/calling/2026-09/inbound-call', 'POST'] as const
}

export function getPostCrmExtensionsCalling202609InboundCallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>[0]
      options?: Parameters<
        (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmExtensionsCalling202609InboundCallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09']['inbound-call'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmExtensionsCalling202609InboundCall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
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
    const mutationDefaults = getPostCrmExtensionsCalling202609InboundCallMutationOptions<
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

export function getPostCrmExtensionsCalling202609TranscriptsMutationKey() {
  return ['crm', '/crm/extensions/calling/2026-09/transcripts', 'POST'] as const
}

export function getPostCrmExtensionsCalling202609TranscriptsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']>[0]
      options?: Parameters<
        (typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmExtensionsCalling202609TranscriptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'].transcripts.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmExtensionsCalling202609Transcripts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['transcripts']['post']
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
    const mutationDefaults = getPostCrmExtensionsCalling202609TranscriptsMutationOptions<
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

export function getCrmExtensionsCalling202609TranscriptsTranscriptIdQueryKey(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>[0],
) {
  return ['crm', '/crm/extensions/calling/2026-09/transcripts/{transcriptId}', params] as const
}

export function getCrmExtensionsCalling202609TranscriptsTranscriptIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmExtensionsCalling202609TranscriptsTranscriptIdQueryKey>
  >({
    queryKey: getCrmExtensionsCalling202609TranscriptsTranscriptIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09']
        .transcripts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCrmExtensionsCalling202609TranscriptsTranscriptId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmExtensionsCalling202609TranscriptsTranscriptIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmExtensionsCalling202609TranscriptsTranscriptIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCrmExtensionsCalling202609TranscriptsTranscriptIdMutationKey() {
  return ['crm', '/crm/extensions/calling/2026-09/transcripts/{transcriptId}', 'DELETE'] as const
}

export function getDeleteCrmExtensionsCalling202609TranscriptsTranscriptIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmExtensionsCalling202609TranscriptsTranscriptIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09']
        .transcripts(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCrmExtensionsCalling202609TranscriptsTranscriptId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']['transcripts']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']['transcripts']>['delete']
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
      getDeleteCrmExtensionsCalling202609TranscriptsTranscriptIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
