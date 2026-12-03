import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1CodeReferencesKey() {
  return ['v1', '/v1/code-references', 'POST'] as const
}

export function usePostV1CodeReferences<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['code-references']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['code-references']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['code-references']['post']>[0]
      options?: Parameters<(typeof client.v1)['code-references']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CodeReferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['code-references']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['code-references']['post']>[0]
        options?: Parameters<(typeof client.v1)['code-references']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['code-references']['post']>[0]
            options?: Parameters<(typeof client.v1)['code-references']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['code-references'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CodeReferencesDeleteReportsKey() {
  return ['v1', '/v1/code-references/delete-reports', 'POST'] as const
}

export function usePostV1CodeReferencesDeleteReports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['code-references']['delete-reports']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['code-references']['delete-reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[0]
      options?: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CodeReferencesDeleteReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['code-references']['delete-reports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[0]
        options?: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[0]
            options?: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['code-references']['delete-reports'].post(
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

export function getGetV1ConfigsConfigIdKey(params: Parameters<typeof client.v1.configs>[0]) {
  return ['v1', '/v1/configs/{configId}', params] as const
}

export function useGetV1ConfigsConfigId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConfigsConfigId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ConfigsConfigIdKey() {
  return ['v1', '/v1/configs/{configId}', 'PUT'] as const
}

export function usePutV1ConfigsConfigId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.configs>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.configs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ConfigsConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.configs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.configs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.configs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.configs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ConfigsConfigIdKey() {
  return ['v1', '/v1/configs/{configId}', 'DELETE'] as const
}

export function useDeleteV1ConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConfigsConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.configs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConfigsConfigIdDeletedSettingsKey(
  params: Parameters<typeof client.v1.configs>[0],
) {
  return ['v1', '/v1/configs/{configId}/deleted-settings', params] as const
}

export function useGetV1ConfigsConfigIdDeletedSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdDeletedSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .configs(params)
          ['deleted-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConfigsConfigIdDeletedSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdDeletedSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .configs(params)
          ['deleted-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConfigsConfigIdEnvironmentsEnvironmentIdKey(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
) {
  return ['v1', '/v1/configs/{configId}/environments/{environmentId}', params, params2] as const
}

export function useGetV1ConfigsConfigIdEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdEnvironmentsEnvironmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .configs(params)
          .environments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConfigsConfigIdEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdEnvironmentsEnvironmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .configs(params)
          .environments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesKey(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
) {
  return [
    'v1',
    '/v1/configs/{configId}/environments/{environmentId}/values',
    params,
    params2,
  ] as const
}

export function useGetV1ConfigsConfigIdEnvironmentsEnvironmentIdValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .configs(params)
          .environments(params2)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConfigsConfigIdEnvironmentsEnvironmentIdValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .configs(params)
          .environments(params2)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConfigsConfigIdSettingsKey(
  params: Parameters<typeof client.v1.configs>[0],
) {
  return ['v1', '/v1/configs/{configId}/settings', params] as const
}

export function useGetV1ConfigsConfigIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configs(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConfigsConfigIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigsConfigIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configs(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConfigsConfigIdSettingsKey() {
  return ['v1', '/v1/configs/{configId}/settings', 'POST'] as const
}

export function usePostV1ConfigsConfigIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConfigsConfigIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.configs(params).settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EnvironmentsEnvironmentIdKey(
  params: Parameters<typeof client.v1.environments>[0],
) {
  return ['v1', '/v1/environments/{environmentId}', params] as const
}

export function useGetV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1EnvironmentsEnvironmentIdKey() {
  return ['v1', '/v1/environments/{environmentId}', 'PUT'] as const
}

export function usePutV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EnvironmentsEnvironmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.environments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1EnvironmentsEnvironmentIdKey() {
  return ['v1', '/v1/environments/{environmentId}', 'DELETE'] as const
}

export function useDeleteV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1EnvironmentsEnvironmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.environments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyKey() {
  return [
    'v1',
    '/v1/environments/{environmentId}/settings/{settingId}/integrationLinks/{integrationLinkType}/{key}',
    'POST',
  ] as const
}

export function usePostV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.environments>['settings']
                >['integrationLinks']
              >
            >['post']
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
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.environments>['settings']
                >['integrationLinks']
              >
            >['post']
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
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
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
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.environments>['settings']
                  >['integrationLinks']
                >
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.environments>['settings']
                  >['integrationLinks']
                >
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .environments(params)
          .settings(params2)
          .integrationLinks(params3)(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyKey() {
  return [
    'v1',
    '/v1/environments/{environmentId}/settings/{settingId}/integrationLinks/{integrationLinkType}/{key}',
    'DELETE',
  ] as const
}

export function useDeleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.environments>['settings']
                >['integrationLinks']
              >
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
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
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
    getDeleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.environments>['settings']
                >['integrationLinks']
              >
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
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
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
                    ReturnType<typeof client.v1.environments>['settings']
                  >['integrationLinks']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.environments>['settings']
                  >['integrationLinks']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .environments(params)
          .settings(params2)
          .integrationLinks(params3)(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EnvironmentsEnvironmentIdSettingsSettingIdValueKey(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
) {
  return [
    'v1',
    '/v1/environments/{environmentId}/settings/{settingId}/value',
    params,
    params2,
  ] as const
}

export function useGetV1EnvironmentsEnvironmentIdSettingsSettingIdValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsEnvironmentIdSettingsSettingIdValueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .environments(params)
          .settings(params2)
          .value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EnvironmentsEnvironmentIdSettingsSettingIdValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsEnvironmentIdSettingsSettingIdValueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .environments(params)
          .settings(params2)
          .value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1EnvironmentsEnvironmentIdSettingsSettingIdValueKey() {
  return ['v1', '/v1/environments/{environmentId}/settings/{settingId}/value', 'PUT'] as const
}

export function usePutV1EnvironmentsEnvironmentIdSettingsSettingIdValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EnvironmentsEnvironmentIdSettingsSettingIdValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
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
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .environments(params)
          .settings(params2)
          .value.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1EnvironmentsEnvironmentIdSettingsSettingIdValueKey() {
  return ['v1', '/v1/environments/{environmentId}/settings/{settingId}/value', 'PATCH'] as const
}

export function usePatchV1EnvironmentsEnvironmentIdSettingsSettingIdValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1EnvironmentsEnvironmentIdSettingsSettingIdValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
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
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .environments(params)
          .settings(params2)
          .value.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1IntegrationLinkIntegrationLinkTypeKeyDetailsKey(
  params: Parameters<typeof client.v1.integrationLink>[0],
  params2: Parameters<ReturnType<typeof client.v1.integrationLink>>[0],
) {
  return ['v1', '/v1/integrationLink/{integrationLinkType}/{key}/details', params, params2] as const
}

export function useGetV1IntegrationLinkIntegrationLinkTypeKeyDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrationLink>[0],
  params2: Parameters<ReturnType<typeof client.v1.integrationLink>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationLinkIntegrationLinkTypeKeyDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .integrationLink(params)(params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1IntegrationLinkIntegrationLinkTypeKeyDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrationLink>[0],
  params2: Parameters<ReturnType<typeof client.v1.integrationLink>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationLinkIntegrationLinkTypeKeyDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .integrationLink(params)(params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1JiraConnectKey() {
  return ['v1', '/v1/jira/Connect', 'POST'] as const
}

export function usePostV1JiraConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jira.Connect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jira.Connect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jira.Connect.post>[0]
      options?: Parameters<typeof client.v1.jira.Connect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JiraConnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jira.Connect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jira.Connect.post>[0]
        options?: Parameters<typeof client.v1.jira.Connect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jira.Connect.post>[0]
            options?: Parameters<typeof client.v1.jira.Connect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jira.Connect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyKey() {
  return [
    'v1',
    '/v1/jira/environments/{environmentId}/settings/{settingId}/integrationLinks/{key}',
    'POST',
  ] as const
}

export function usePostV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.jira.environments>['settings']>['integrationLinks']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jira.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.jira.environments>['settings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.jira.environments>['settings']>['integrationLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.jira.environments>['settings']
              >['integrationLinks']
            >['post']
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
              ReturnType<typeof client.v1.jira.environments>['settings']
            >['integrationLinks']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.jira.environments>['settings']
            >['integrationLinks']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.jira.environments>['settings']
              >['integrationLinks']
            >['post']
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
              ReturnType<typeof client.v1.jira.environments>['settings']
            >['integrationLinks']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.jira.environments>['settings']
            >['integrationLinks']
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
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.jira.environments>['settings']
                >['integrationLinks']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.jira.environments>['settings']
                >['integrationLinks']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jira
          .environments(params)
          .settings(params2)
          .integrationLinks(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MeKey() {
  return ['v1', '/v1/me'] as const
}

export function useGetV1Me<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetV1MeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Me<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetV1MeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsKey() {
  return ['v1', '/v1/organizations'] as const
}

export function useGetV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1OrganizationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1OrganizationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdAuditlogsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/auditlogs', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdAuditlogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdAuditlogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).auditlogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdAuditlogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdAuditlogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).auditlogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdMembersKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/members', params] as const
}

export function useGetV1OrganizationsOrganizationIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdMembersUserIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .members(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdMembersUserIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', 'DELETE'] as const
}

export function useDeleteV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1OrganizationsOrganizationIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdProductsKey() {
  return ['v1', '/v1/organizations/{organizationId}/products', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['products']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['products']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['products']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PermissionsPermissionGroupIdKey(
  params: Parameters<typeof client.v1.permissions>[0],
) {
  return ['v1', '/v1/permissions/{permissionGroupId}', params] as const
}

export function useGetV1PermissionsPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PermissionsPermissionGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PermissionsPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PermissionsPermissionGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PermissionsPermissionGroupIdKey() {
  return ['v1', '/v1/permissions/{permissionGroupId}', 'PUT'] as const
}

export function usePutV1PermissionsPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.permissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.permissions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.permissions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PermissionsPermissionGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.permissions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.permissions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.permissions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.permissions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PermissionsPermissionGroupIdKey() {
  return ['v1', '/v1/permissions/{permissionGroupId}', 'DELETE'] as const
}

export function useDeleteV1PermissionsPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.permissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PermissionsPermissionGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProductsKey() {
  return ['v1', '/v1/products'] as const
}

export function useGetV1Products<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ProductsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Products<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ProductsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProductsProductIdKey(params: Parameters<typeof client.v1.products>[0]) {
  return ['v1', '/v1/products/{productId}', params] as const
}

export function useGetV1ProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ProductsProductIdKey() {
  return ['v1', '/v1/products/{productId}', 'PUT'] as const
}

export function usePutV1ProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ProductsProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.products>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.products>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.products(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProductsProductIdKey() {
  return ['v1', '/v1/products/{productId}', 'DELETE'] as const
}

export function useDeleteV1ProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.products>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProductsProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.products>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.products>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.products>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.products(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProductsProductIdAuditlogsKey(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['auditlogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/products/{productId}/auditlogs', params, keyArgs] as const
}

export function useGetV1ProductsProductIdAuditlogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['auditlogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdAuditlogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).auditlogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProductsProductIdAuditlogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['auditlogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdAuditlogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).auditlogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProductsProductIdConfigsKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/configs', params] as const
}

export function useGetV1ProductsProductIdConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['configs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdConfigsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProductsProductIdConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['configs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdConfigsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProductsProductIdConfigsKey() {
  return ['v1', '/v1/products/{productId}/configs', 'POST'] as const
}

export function usePostV1ProductsProductIdConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsProductIdConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.products(params).configs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProductsProductIdEnvironmentsKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/environments', params] as const
}

export function useGetV1ProductsProductIdEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['environments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdEnvironmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProductsProductIdEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['environments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdEnvironmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProductsProductIdEnvironmentsKey() {
  return ['v1', '/v1/products/{productId}/environments', 'POST'] as const
}

export function usePostV1ProductsProductIdEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsProductIdEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .products(params)
          .environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProductsProductIdMembersKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/members', params] as const
}

export function useGetV1ProductsProductIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProductsProductIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProductsProductIdMembersInviteKey() {
  return ['v1', '/v1/products/{productId}/members/invite', 'POST'] as const
}

export function usePostV1ProductsProductIdMembersInvite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.products>['members']['invite']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['members']['invite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['members']['invite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsProductIdMembersInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['members']['invite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['members']['invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.products>['members']['invite']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.products>['members']['invite']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .products(params)
          .members.invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProductsProductIdMembersUserIdKey() {
  return ['v1', '/v1/products/{productId}/members/{userId}', 'DELETE'] as const
}

export function useDeleteV1ProductsProductIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  params2: Parameters<ReturnType<typeof client.v1.products>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProductsProductIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .products(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProductsProductIdPermissionsKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/permissions', params] as const
}

export function useGetV1ProductsProductIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProductsProductIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProductsProductIdPermissionsKey() {
  return ['v1', '/v1/products/{productId}/permissions', 'POST'] as const
}

export function usePostV1ProductsProductIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsProductIdPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .products(params)
          .permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProductsProductIdSegmentsKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/segments', params] as const
}

export function useGetV1ProductsProductIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdSegmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProductsProductIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdSegmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProductsProductIdSegmentsKey() {
  return ['v1', '/v1/products/{productId}/segments', 'POST'] as const
}

export function usePostV1ProductsProductIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsProductIdSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .products(params)
          .segments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProductsProductIdTagsKey(params: Parameters<typeof client.v1.products>[0]) {
  return ['v1', '/v1/products/{productId}/tags', params] as const
}

export function useGetV1ProductsProductIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProductsProductIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.products>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProductsProductIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.products(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProductsProductIdTagsKey() {
  return ['v1', '/v1/products/{productId}/tags', 'POST'] as const
}

export function usePostV1ProductsProductIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsProductIdTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.products(params).tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SegmentsSegmentIdKey(params: Parameters<typeof client.v1.segments>[0]) {
  return ['v1', '/v1/segments/{segmentId}', params] as const
}

export function useGetV1SegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SegmentsSegmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SegmentsSegmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1SegmentsSegmentIdKey() {
  return ['v1', '/v1/segments/{segmentId}', 'PUT'] as const
}

export function usePutV1SegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.segments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.segments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.segments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SegmentsSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.segments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.segments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.segments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.segments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.segments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.segments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1SegmentsSegmentIdKey() {
  return ['v1', '/v1/segments/{segmentId}', 'DELETE'] as const
}

export function useDeleteV1SegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SegmentsSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.segments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SettingsSettingIdKey(params: Parameters<typeof client.v1.settings>[0]) {
  return ['v1', '/v1/settings/{settingId}', params] as const
}

export function useGetV1SettingsSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SettingsSettingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SettingsSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SettingsSettingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1SettingsSettingIdKey() {
  return ['v1', '/v1/settings/{settingId}', 'DELETE'] as const
}

export function useDeleteV1SettingsSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SettingsSettingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.settings(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1SettingsSettingIdKey() {
  return ['v1', '/v1/settings/{settingId}', 'PATCH'] as const
}

export function usePatchV1SettingsSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.settings>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.settings>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1SettingsSettingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.settings>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.settings>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.settings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.settings>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.settings(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SettingsSettingKeyOrIdValueKey(
  params: Parameters<typeof client.v1.settings>[0],
) {
  return ['v1', '/v1/settings/{settingKeyOrId}/value', params] as const
}

export function useGetV1SettingsSettingKeyOrIdValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.settings>['value']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SettingsSettingKeyOrIdValueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.settings(params).value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SettingsSettingKeyOrIdValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.settings>['value']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SettingsSettingKeyOrIdValueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.settings(params).value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1SettingsSettingKeyOrIdValueKey() {
  return ['v1', '/v1/settings/{settingKeyOrId}/value', 'PUT'] as const
}

export function usePutV1SettingsSettingKeyOrIdValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SettingsSettingKeyOrIdValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.settings(params).value.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1SettingsSettingKeyOrIdValueKey() {
  return ['v1', '/v1/settings/{settingKeyOrId}/value', 'PATCH'] as const
}

export function usePatchV1SettingsSettingKeyOrIdValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1SettingsSettingKeyOrIdValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.settings(params).value.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TagsTagIdKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{tagId}', params] as const
}

export function useGetV1TagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TagsTagIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TagsTagIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1TagsTagIdKey() {
  return ['v1', '/v1/tags/{tagId}', 'PUT'] as const
}

export function usePutV1TagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TagsTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TagsTagIdKey() {
  return ['v1', '/v1/tags/{tagId}', 'DELETE'] as const
}

export function useDeleteV1TagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TagsTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TagsTagIdSettingsKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{tagId}/settings', params] as const
}

export function useGetV1TagsTagIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsTagIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TagsTagIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsTagIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
