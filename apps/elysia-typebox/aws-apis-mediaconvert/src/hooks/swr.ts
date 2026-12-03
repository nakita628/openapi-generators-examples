import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20170829Key() {
  return ['2017-08-29'] as const
}

export function getPost20170829CertificatesKey() {
  return ['2017-08-29', '/2017-08-29/certificates', 'POST'] as const
}

export function usePost20170829Certificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20170829CertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[0]
        options?: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].certificates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829JobsIdKey(
  params: Parameters<(typeof client)['2017-08-29']['jobs']>[0],
) {
  return ['2017-08-29', '/2017-08-29/jobs/{id}', params] as const
}

export function useGet20170829JobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829JobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829JobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829JobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20170829JobsIdKey() {
  return ['2017-08-29', '/2017-08-29/jobs/{id}', 'DELETE'] as const
}

export function useDelete20170829JobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20170829JobsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29']
          .jobs(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829JobsKey(
  options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/jobs', keyArgs] as const
}

export function useGet20170829Jobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829JobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829Jobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829JobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20170829JobsKey() {
  return ['2017-08-29', '/2017-08-29/jobs', 'POST'] as const
}

export function usePost20170829Jobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20170829JobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[0]
        options?: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829JobTemplatesKey(
  options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/jobTemplates', keyArgs] as const
}

export function useGet20170829JobTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829JobTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].jobTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829JobTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829JobTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].jobTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20170829JobTemplatesKey() {
  return ['2017-08-29', '/2017-08-29/jobTemplates', 'POST'] as const
}

export function usePost20170829JobTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20170829JobTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[0]
        options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].jobTemplates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829PresetsKey(
  options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/presets', keyArgs] as const
}

export function useGet20170829Presets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829PresetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].presets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829Presets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829PresetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].presets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20170829PresetsKey() {
  return ['2017-08-29', '/2017-08-29/presets', 'POST'] as const
}

export function usePost20170829Presets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2017-08-29']['presets']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['presets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20170829PresetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2017-08-29']['presets']['post']>[0]
        options?: Parameters<(typeof client)['2017-08-29']['presets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2017-08-29']['presets']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['presets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].presets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829QueuesKey(
  options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/queues', keyArgs] as const
}

export function useGet20170829Queues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829QueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829Queues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829QueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20170829QueuesKey() {
  return ['2017-08-29', '/2017-08-29/queues', 'POST'] as const
}

export function usePost20170829Queues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2017-08-29']['queues']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['queues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20170829QueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2017-08-29']['queues']['post']>[0]
        options?: Parameters<(typeof client)['2017-08-29']['queues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2017-08-29']['queues']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['queues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].queues.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829JobTemplatesNameKey(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
) {
  return ['2017-08-29', '/2017-08-29/jobTemplates/{name}', params] as const
}

export function useGet20170829JobTemplatesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829JobTemplatesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].jobTemplates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829JobTemplatesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829JobTemplatesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].jobTemplates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20170829JobTemplatesNameKey() {
  return ['2017-08-29', '/2017-08-29/jobTemplates/{name}', 'PUT'] as const
}

export function usePut20170829JobTemplatesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20170829JobTemplatesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29']
          .jobTemplates(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20170829JobTemplatesNameKey() {
  return ['2017-08-29', '/2017-08-29/jobTemplates/{name}', 'DELETE'] as const
}

export function useDelete20170829JobTemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20170829JobTemplatesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>[1]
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
              ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29']
          .jobTemplates(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829PolicyKey() {
  return ['2017-08-29', '/2017-08-29/policy'] as const
}

export function useGet20170829Policy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet20170829PolicyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829Policy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2017-08-29']['policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet20170829PolicyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20170829PolicyKey() {
  return ['2017-08-29', '/2017-08-29/policy', 'PUT'] as const
}

export function usePut20170829Policy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2017-08-29']['policy']['put']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['policy']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20170829PolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2017-08-29']['policy']['put']>[0]
        options?: Parameters<(typeof client)['2017-08-29']['policy']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2017-08-29']['policy']['put']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['policy']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].policy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20170829PolicyKey() {
  return ['2017-08-29', '/2017-08-29/policy', 'DELETE'] as const
}

export function useDelete20170829Policy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20170829PolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[0]
        options?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].policy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829PresetsNameKey(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
) {
  return ['2017-08-29', '/2017-08-29/presets/{name}', params] as const
}

export function useGet20170829PresetsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829PresetsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].presets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829PresetsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829PresetsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].presets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20170829PresetsNameKey() {
  return ['2017-08-29', '/2017-08-29/presets/{name}', 'PUT'] as const
}

export function usePut20170829PresetsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20170829PresetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29']
          .presets(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20170829PresetsNameKey() {
  return ['2017-08-29', '/2017-08-29/presets/{name}', 'DELETE'] as const
}

export function useDelete20170829PresetsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20170829PresetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29']
          .presets(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829QueuesNameKey(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
) {
  return ['2017-08-29', '/2017-08-29/queues/{name}', params] as const
}

export function useGet20170829QueuesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829QueuesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].queues(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829QueuesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829QueuesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].queues(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20170829QueuesNameKey() {
  return ['2017-08-29', '/2017-08-29/queues/{name}', 'PUT'] as const
}

export function usePut20170829QueuesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20170829QueuesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].queues(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20170829QueuesNameKey() {
  return ['2017-08-29', '/2017-08-29/queues/{name}', 'DELETE'] as const
}

export function useDelete20170829QueuesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20170829QueuesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29']
          .queues(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20170829EndpointsKey() {
  return ['2017-08-29', '/2017-08-29/endpoints', 'POST'] as const
}

export function usePost20170829Endpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20170829EndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[0]
        options?: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20170829CertificatesArnKey() {
  return ['2017-08-29', '/2017-08-29/certificates/{arn}', 'DELETE'] as const
}

export function useDelete20170829CertificatesArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['certificates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20170829CertificatesArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>[1]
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
              ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29']
          .certificates(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20170829TagsArnKey(
  params: Parameters<(typeof client)['2017-08-29']['tags']>[0],
) {
  return ['2017-08-29', '/2017-08-29/tags/{arn}', params] as const
}

export function useGet20170829TagsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829TagsArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170829TagsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170829TagsArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-08-29'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20170829TagsArnKey() {
  return ['2017-08-29', '/2017-08-29/tags/{arn}', 'PUT'] as const
}

export function usePut20170829TagsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20170829TagsArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].tags(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20170829TagsKey() {
  return ['2017-08-29', '/2017-08-29/tags', 'POST'] as const
}

export function usePost20170829Tags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2017-08-29']['tags']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['tags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20170829TagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2017-08-29']['tags']['post']>[0]
        options?: Parameters<(typeof client)['2017-08-29']['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2017-08-29']['tags']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-08-29'].tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
