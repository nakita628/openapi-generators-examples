import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1SmsVoiceConfigurationSetsKey(
  options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sms-voice/configuration-sets', keyArgs] as const
}

export function useGetV1SmsVoiceConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SmsVoiceConfigurationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['sms-voice']['configuration-sets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SmsVoiceConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SmsVoiceConfigurationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['sms-voice']['configuration-sets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1SmsVoiceConfigurationSetsKey() {
  return ['v1', '/v1/sms-voice/configuration-sets', 'POST'] as const
}

export function usePostV1SmsVoiceConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[0]
      options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SmsVoiceConfigurationSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[0]
        options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[0]
            options?: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['sms-voice']['configuration-sets'].post(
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

export function getGetV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsKey(
  params: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0],
) {
  return [
    'v1',
    '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations',
    params,
  ] as const
}

export function useGetV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations<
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
  params: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['sms-voice']
          ['configuration-sets'](params)
          ['event-destinations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations<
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
  params: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['sms-voice']
          ['configuration-sets'](params)
          ['event-destinations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsKey() {
  return [
    'v1',
    '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.v1)['sms-voice']['configuration-sets']
              >['event-destinations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v1)['sms-voice']['configuration-sets']
              >['event-destinations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['sms-voice']
          ['configuration-sets'](params)
          ['event-destinations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameKey() {
  return ['v1', '/v1/sms-voice/configuration-sets/{ConfigurationSetName}', 'DELETE'] as const
}

export function useDeleteV1SmsVoiceConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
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
              ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['sms-voice']
          ['configuration-sets'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey() {
  return [
    'v1',
    '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v1['sms-voice']
          ['configuration-sets'](params)
          ['event-destinations'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey() {
  return [
    'v1',
    '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client.v1)['sms-voice']['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1)['sms-voice']['configuration-sets']>['event-destinations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v1['sms-voice']
          ['configuration-sets'](params)
          ['event-destinations'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SmsVoiceVoiceMessageKey() {
  return ['v1', '/v1/sms-voice/voice/message', 'POST'] as const
}

export function usePostV1SmsVoiceVoiceMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sms-voice']['voice']['message']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sms-voice']['voice']['message']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[0]
      options?: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SmsVoiceVoiceMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['sms-voice']['voice']['message']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[0]
        options?: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[0]
            options?: Parameters<(typeof client.v1)['sms-voice']['voice']['message']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['sms-voice'].voice.message.post(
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
