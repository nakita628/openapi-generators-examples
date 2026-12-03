import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getConfigurationKey() {
  return ['configuration'] as const
}

export function getIntentKey() {
  return ['intent'] as const
}

export function getQueuesKey() {
  return ['queues'] as const
}

export function getGetConfigurationKey() {
  return ['configuration', '/configuration'] as const
}

export function useGetConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigurationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigurationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIntentAddMediaKey() {
  return ['intent', '/intent/addMedia', 'POST'] as const
}

export function usePostIntentAddMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.addMedia.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.intent.addMedia.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.intent.addMedia.post>[0]
      options: Parameters<typeof client.intent.addMedia.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntentAddMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.intent.addMedia.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.intent.addMedia.post>[0]
        options: Parameters<typeof client.intent.addMedia.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.intent.addMedia.post>[0]
            options: Parameters<typeof client.intent.addMedia.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.intent.addMedia.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntentPlayMediaKey() {
  return ['intent', '/intent/playMedia', 'POST'] as const
}

export function usePostIntentPlayMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.playMedia.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.intent.playMedia.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.intent.playMedia.post>[0]
      options: Parameters<typeof client.intent.playMedia.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntentPlayMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.intent.playMedia.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.intent.playMedia.post>[0]
        options: Parameters<typeof client.intent.playMedia.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.intent.playMedia.post>[0]
            options: Parameters<typeof client.intent.playMedia.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.intent.playMedia.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntentUpdateMediaAffinityKey() {
  return ['intent', '/intent/updateMediaAffinity', 'POST'] as const
}

export function usePostIntentUpdateMediaAffinity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.intent.updateMediaAffinity.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.intent.updateMediaAffinity.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.intent.updateMediaAffinity.post>[0]
      options: Parameters<typeof client.intent.updateMediaAffinity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntentUpdateMediaAffinityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.intent.updateMediaAffinity.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.intent.updateMediaAffinity.post>[0]
        options: Parameters<typeof client.intent.updateMediaAffinity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.intent.updateMediaAffinity.post>[0]
            options: Parameters<typeof client.intent.updateMediaAffinity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.intent.updateMediaAffinity.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueuesPlayMediaKey() {
  return ['queues', '/queues/playMedia', 'POST'] as const
}

export function usePostQueuesPlayMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.playMedia.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.queues.playMedia.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.queues.playMedia.post>[0]
      options: Parameters<typeof client.queues.playMedia.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueuesPlayMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.queues.playMedia.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.queues.playMedia.post>[0]
        options: Parameters<typeof client.queues.playMedia.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.queues.playMedia.post>[0]
            options: Parameters<typeof client.queues.playMedia.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.queues.playMedia.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueuesUpdateActivityKey() {
  return ['queues', '/queues/updateActivity', 'POST'] as const
}

export function usePostQueuesUpdateActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.updateActivity.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.queues.updateActivity.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.queues.updateActivity.post>[0]
      options: Parameters<typeof client.queues.updateActivity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueuesUpdateActivityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.queues.updateActivity.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.queues.updateActivity.post>[0]
        options: Parameters<typeof client.queues.updateActivity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.queues.updateActivity.post>[0]
            options: Parameters<typeof client.queues.updateActivity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.queues.updateActivity.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
