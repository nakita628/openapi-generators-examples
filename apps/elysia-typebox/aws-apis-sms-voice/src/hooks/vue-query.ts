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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1SmsVoiceConfigurationSetsQueryKey(
  options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sms-voice/configuration-sets', keyArgs] as const
}

export function getV1SmsVoiceConfigurationSetsQueryOptions(
  options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['get']>[0],
) {
  return {
    queryKey: getV1SmsVoiceConfigurationSetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['sms-voice']['configuration-sets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SmsVoiceConfigurationSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SmsVoiceConfigurationSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SmsVoiceConfigurationSetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['sms-voice']['configuration-sets'].get({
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

export function getPostV1SmsVoiceConfigurationSetsMutationKey() {
  return ['v1', '/v1/sms-voice/configuration-sets', 'POST'] as const
}

export function getPostV1SmsVoiceConfigurationSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[0]
      options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SmsVoiceConfigurationSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sms-voice']['configuration-sets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SmsVoiceConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[0]
            options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[1]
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
  const mutationDefaults = getPostV1SmsVoiceConfigurationSetsMutationOptions<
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

export function getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>,
) {
  return [
    'v1',
    '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations',
    toValue(params),
  ] as const
}

export function getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['sms-voice']
        ['configuration-sets'](toValue(params))
        ['event-destinations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['sms-voice']['configuration-sets']
        >['event-destinations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['sms-voice']['configuration-sets']
        >['event-destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1)['sms-voice']['configuration-sets']
                >['event-destinations']['get']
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
                  (typeof client.v1)['sms-voice']['configuration-sets']
                >['event-destinations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['sms-voice']
          ['configuration-sets'](toValue(params))
          ['event-destinations'].get({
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

export function getPostV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsMutationKey() {
  return [
    'v1',
    '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations',
    'POST',
  ] as const
}

export function getPostV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['sms-voice']['configuration-sets']
        >['event-destinations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1)['sms-voice']['configuration-sets']
          >['event-destinations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1)['sms-voice']['configuration-sets']
        >['event-destinations']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1)['sms-voice']['configuration-sets']
        >['event-destinations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sms-voice']
        ['configuration-sets'](toValue(params))
        ['event-destinations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['sms-voice']['configuration-sets']
        >['event-destinations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1)['sms-voice']['configuration-sets']
                >['event-destinations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v1)['sms-voice']['configuration-sets']
              >['event-destinations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v1)['sms-voice']['configuration-sets']
              >['event-destinations']['post']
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
    getPostV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsMutationOptions<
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

export function getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameMutationKey() {
  return ['v1', '/v1/sms-voice/configuration-sets/{ConfigurationSetName}', 'DELETE'] as const
}

export function getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sms-voice']
        ['configuration-sets'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SmsVoiceConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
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
  const mutationDefaults = getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameMutationOptions<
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

export function getPutV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey() {
  return [
    'v1',
    '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'PUT',
  ] as const
}

export function getPutV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sms-voice']
        ['configuration-sets'](toValue(params))
        ['event-destinations'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.v1)['sms-voice']['configuration-sets']
                  >['event-destinations']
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
                  (typeof client.v1)['sms-voice']['configuration-sets']
                >['event-destinations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v1)['sms-voice']['configuration-sets']
                >['event-destinations']
              >['put']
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
    getPutV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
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

export function getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey() {
  return [
    'v1',
    '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'DELETE',
  ] as const
}

export function getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sms-voice']
        ['configuration-sets'](toValue(params))
        ['event-destinations'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.v1)['sms-voice']['configuration-sets']
                  >['event-destinations']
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
                  (typeof client.v1)['sms-voice']['configuration-sets']
                >['event-destinations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v1)['sms-voice']['configuration-sets']
                >['event-destinations']
              >['delete']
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
    getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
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

export function getPostV1SmsVoiceVoiceMessageMutationKey() {
  return ['v1', '/v1/sms-voice/voice/message', 'POST'] as const
}

export function getPostV1SmsVoiceVoiceMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['voice']['message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sms-voice']['voice']['message']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[0]
      options?: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SmsVoiceVoiceMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sms-voice'].voice.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SmsVoiceVoiceMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['voice']['message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['sms-voice']['voice']['message']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[0]
            options?: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[1]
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
  const mutationDefaults = getPostV1SmsVoiceVoiceMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
