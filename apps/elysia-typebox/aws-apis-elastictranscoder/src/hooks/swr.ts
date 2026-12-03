import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20120925Key() {
  return ['2012-09-25'] as const
}

export function getGet20120925JobsIdKey(
  params: Parameters<(typeof client)['2012-09-25']['jobs']>[0],
) {
  return ['2012-09-25', '/2012-09-25/jobs/{Id}', params] as const
}

export function useGet20120925JobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925JobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20120925JobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925JobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20120925JobsIdKey() {
  return ['2012-09-25', '/2012-09-25/jobs/{Id}', 'DELETE'] as const
}

export function useDelete20120925JobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20120925JobsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25']
          .jobs(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20120925JobsKey() {
  return ['2012-09-25', '/2012-09-25/jobs', 'POST'] as const
}

export function usePost20120925Jobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['jobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[0]
      options?: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20120925JobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2012-09-25']['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[0]
        options?: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[0]
            options?: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25'].jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20120925PipelinesKey(
  options?: Parameters<(typeof client)['2012-09-25']['pipelines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2012-09-25', '/2012-09-25/pipelines', keyArgs] as const
}

export function useGet20120925Pipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2012-09-25']['pipelines']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925PipelinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].pipelines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20120925Pipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2012-09-25']['pipelines']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925PipelinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].pipelines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20120925PipelinesKey() {
  return ['2012-09-25', '/2012-09-25/pipelines', 'POST'] as const
}

export function usePost20120925Pipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[0]
      options?: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20120925PipelinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[0]
        options?: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[0]
            options?: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25'].pipelines.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20120925PresetsKey(
  options?: Parameters<(typeof client)['2012-09-25']['presets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2012-09-25', '/2012-09-25/presets', keyArgs] as const
}

export function useGet20120925Presets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2012-09-25']['presets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925PresetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].presets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20120925Presets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2012-09-25']['presets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925PresetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].presets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20120925PresetsKey() {
  return ['2012-09-25', '/2012-09-25/presets', 'POST'] as const
}

export function usePost20120925Presets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2012-09-25']['presets']['post']>[0]
      options?: Parameters<(typeof client)['2012-09-25']['presets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20120925PresetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2012-09-25']['presets']['post']>[0]
        options?: Parameters<(typeof client)['2012-09-25']['presets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2012-09-25']['presets']['post']>[0]
            options?: Parameters<(typeof client)['2012-09-25']['presets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25'].presets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20120925PipelinesIdKey(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
) {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}', params] as const
}

export function useGet20120925PipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925PipelinesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].pipelines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20120925PipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925PipelinesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].pipelines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20120925PipelinesIdKey() {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}', 'PUT'] as const
}

export function usePut20120925PipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20120925PipelinesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25']
          .pipelines(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20120925PipelinesIdKey() {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}', 'DELETE'] as const
}

export function useDelete20120925PipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20120925PipelinesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25']
          .pipelines(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20120925PresetsIdKey(
  params: Parameters<(typeof client)['2012-09-25']['presets']>[0],
) {
  return ['2012-09-25', '/2012-09-25/presets/{Id}', params] as const
}

export function useGet20120925PresetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['presets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925PresetsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].presets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20120925PresetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['presets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925PresetsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].presets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20120925PresetsIdKey() {
  return ['2012-09-25', '/2012-09-25/presets/{Id}', 'DELETE'] as const
}

export function useDelete20120925PresetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['presets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20120925PresetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25']
          .presets(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20120925JobsByPipelinePipelineIdKey(
  params: Parameters<(typeof client)['2012-09-25']['jobsByPipeline']>[0],
  options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2012-09-25', '/2012-09-25/jobsByPipeline/{PipelineId}', params, keyArgs] as const
}

export function useGet20120925JobsByPipelinePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByPipeline']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925JobsByPipelinePipelineIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].jobsByPipeline(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20120925JobsByPipelinePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByPipeline']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925JobsByPipelinePipelineIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].jobsByPipeline(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20120925JobsByStatusStatusKey(
  params: Parameters<(typeof client)['2012-09-25']['jobsByStatus']>[0],
  options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2012-09-25', '/2012-09-25/jobsByStatus/{Status}', params, keyArgs] as const
}

export function useGet20120925JobsByStatusStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByStatus']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925JobsByStatusStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].jobsByStatus(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20120925JobsByStatusStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByStatus']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20120925JobsByStatusStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2012-09-25'].jobsByStatus(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20120925RoleTestsKey() {
  return ['2012-09-25', '/2012-09-25/roleTests', 'POST'] as const
}

export function usePost20120925RoleTests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['roleTests']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['roleTests']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[0]
      options?: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20120925RoleTestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2012-09-25']['roleTests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[0]
        options?: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[0]
            options?: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25'].roleTests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20120925PipelinesIdNotificationsKey() {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}/notifications', 'POST'] as const
}

export function usePost20120925PipelinesIdNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20120925PipelinesIdNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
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
              ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25']
          .pipelines(params)
          .notifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20120925PipelinesIdStatusKey() {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}/status', 'POST'] as const
}

export function usePost20120925PipelinesIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20120925PipelinesIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']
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
              ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2012-09-25']
          .pipelines(params)
          .status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
