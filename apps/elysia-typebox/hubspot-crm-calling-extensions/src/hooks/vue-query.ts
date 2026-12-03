import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function usePostCrmExtensionsCalling202609InboundCall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmExtensionsCalling202609InboundCallMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmExtensionsCalling202609RecordingsReadyMutationKey() {
  return ['crm', '/crm/extensions/calling/2026-09/recordings/ready', 'POST'] as const
}

export function getPostCrmExtensionsCalling202609RecordingsReadyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmExtensionsCalling202609RecordingsReadyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'].recordings.ready.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmExtensionsCalling202609RecordingsReady<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmExtensionsCalling202609RecordingsReadyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmExtensionsCalling202609AppIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
) {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings', toValue(params)] as const
}

export function getCrmExtensionsCalling202609AppIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCrmExtensionsCalling202609AppIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmExtensionsCalling202609AppIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmExtensionsCalling202609AppIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmExtensionsCalling202609AppIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](
          toValue(params),
        ).settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCrmExtensionsCalling202609AppIdSettingsMutationKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings', 'POST'] as const
}

export function getPostCrmExtensionsCalling202609AppIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmExtensionsCalling202609AppIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmExtensionsCalling202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmExtensionsCalling202609AppIdSettingsMutationOptions<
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

export function getDeleteCrmExtensionsCalling202609AppIdSettingsMutationKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings', 'DELETE'] as const
}

export function getDeleteCrmExtensionsCalling202609AppIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmExtensionsCalling202609AppIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmExtensionsCalling202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmExtensionsCalling202609AppIdSettingsMutationOptions<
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

export function getPatchCrmExtensionsCalling202609AppIdSettingsMutationKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings', 'PATCH'] as const
}

export function getPatchCrmExtensionsCalling202609AppIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmExtensionsCalling202609AppIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmExtensionsCalling202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmExtensionsCalling202609AppIdSettingsMutationOptions<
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

export function getCrmExtensionsCalling202609AppIdSettingsChannelConnectionQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
) {
  return [
    'crm',
    '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
    toValue(params),
  ] as const
}

export function getCrmExtensionsCalling202609AppIdSettingsChannelConnectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<
      (typeof client.crm.extensions.calling)['2026-09']
    >['settings']['channel-connection']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmExtensionsCalling202609AppIdSettingsChannelConnectionQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings['channel-connection'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmExtensionsCalling202609AppIdSettingsChannelConnection<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']
                >['settings']['channel-connection']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']
                >['settings']['channel-connection']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmExtensionsCalling202609AppIdSettingsChannelConnectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.crm.extensions.calling)['2026-09']
      >['settings']['channel-connection']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmExtensionsCalling202609AppIdSettingsChannelConnectionQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](
          toValue(params),
        ).settings['channel-connection'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationKey() {
  return [
    'crm',
    '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
    'POST',
  ] as const
}

export function getPostCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings['channel-connection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmExtensionsCalling202609AppIdSettingsChannelConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']
                >['settings']['channel-connection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationOptions<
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

export function getDeleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationKey() {
  return [
    'crm',
    '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
    'DELETE',
  ] as const
}

export function getDeleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings['channel-connection'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmExtensionsCalling202609AppIdSettingsChannelConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']
                >['settings']['channel-connection']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationOptions<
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

export function getPatchCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationKey() {
  return [
    'crm',
    '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
    'PATCH',
  ] as const
}

export function getPatchCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings['channel-connection'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmExtensionsCalling202609AppIdSettingsChannelConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']
                >['settings']['channel-connection']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchCrmExtensionsCalling202609AppIdSettingsChannelConnectionMutationOptions<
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

export function getCrmExtensionsCalling202609AppIdSettingsRecordingQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
) {
  return [
    'crm',
    '/crm/extensions/calling/2026-09/{appId}/settings/recording',
    toValue(params),
  ] as const
}

export function getCrmExtensionsCalling202609AppIdSettingsRecordingQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['recording']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCrmExtensionsCalling202609AppIdSettingsRecordingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings.recording.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmExtensionsCalling202609AppIdSettingsRecording<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']
                >['settings']['recording']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']
                >['settings']['recording']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmExtensionsCalling202609AppIdSettingsRecordingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['recording']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmExtensionsCalling202609AppIdSettingsRecordingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](
          toValue(params),
        ).settings.recording.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCrmExtensionsCalling202609AppIdSettingsRecordingMutationKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings/recording', 'POST'] as const
}

export function getPostCrmExtensionsCalling202609AppIdSettingsRecordingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmExtensionsCalling202609AppIdSettingsRecordingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings.recording.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmExtensionsCalling202609AppIdSettingsRecording<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']
                >['settings']['recording']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['recording']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['recording']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmExtensionsCalling202609AppIdSettingsRecordingMutationOptions<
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

export function getPatchCrmExtensionsCalling202609AppIdSettingsRecordingMutationKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings/recording', 'PATCH'] as const
}

export function getPatchCrmExtensionsCalling202609AppIdSettingsRecordingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmExtensionsCalling202609AppIdSettingsRecordingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.calling['2026-09'](
        toValue(params),
      ).settings.recording.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmExtensionsCalling202609AppIdSettingsRecording<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions.calling)['2026-09']
                >['settings']['recording']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['recording']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['recording']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmExtensionsCalling202609AppIdSettingsRecordingMutationOptions<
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
