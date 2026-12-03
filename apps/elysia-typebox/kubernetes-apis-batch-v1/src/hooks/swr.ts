import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisBatchV1IndexKey() {
  return ['apis', '/apis/batch/v1/'] as const
}

export function useGetApisBatchV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApisBatchV1IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApisBatchV1IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisBatchV1CronjobsKey() {
  return ['apis', '/apis/batch/v1/cronjobs'] as const
}

export function useGetApisBatchV1Cronjobs<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.cronjobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1CronjobsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.cronjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1Cronjobs<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.cronjobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1CronjobsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.cronjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisBatchV1JobsKey() {
  return ['apis', '/apis/batch/v1/jobs'] as const
}

export function useGetApisBatchV1Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApisBatchV1JobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApisBatchV1JobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisBatchV1NamespacesNamespaceCronjobsKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs', params, keyArgs] as const
}

export function useGetApisBatchV1NamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceCronjobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1NamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceCronjobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisBatchV1NamespacesNamespaceCronjobsKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs', 'POST'] as const
}

export function usePostApisBatchV1NamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisBatchV1NamespacesNamespaceCronjobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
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
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs', 'DELETE'] as const
}

export function useDeleteApisBatchV1NamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisBatchV1NamespacesNamespaceCronjobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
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
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisBatchV1NamespacesNamespaceCronjobsNameKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', params, params2] as const
}

export function useGetApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceCronjobsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceCronjobsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', 'PUT'] as const
}

export function usePutApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisBatchV1NamespacesNamespaceCronjobsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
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
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsNameKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', 'DELETE'] as const
}

export function useDeleteApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisBatchV1NamespacesNamespaceCronjobsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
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
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', 'PATCH'] as const
}

export function usePatchApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisBatchV1NamespacesNamespaceCronjobsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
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
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisBatchV1NamespacesNamespaceCronjobsNameStatusKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceCronjobsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceCronjobsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status', 'PUT'] as const
}

export function usePutApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['put']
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
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status', 'PATCH'] as const
}

export function usePatchApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['patch']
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
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .cronjobs(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisBatchV1NamespacesNamespaceJobsKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs', params, keyArgs] as const
}

export function useGetApisBatchV1NamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1NamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisBatchV1NamespacesNamespaceJobsKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs', 'POST'] as const
}

export function usePostApisBatchV1NamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisBatchV1NamespacesNamespaceJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisBatchV1NamespacesNamespaceJobsKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs', 'DELETE'] as const
}

export function useDeleteApisBatchV1NamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisBatchV1NamespacesNamespaceJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']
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
              ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisBatchV1NamespacesNamespaceJobsNameKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', params, params2] as const
}

export function useGetApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceJobsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceJobsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', 'PUT'] as const
}

export function usePutApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisBatchV1NamespacesNamespaceJobsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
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
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisBatchV1NamespacesNamespaceJobsNameKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', 'DELETE'] as const
}

export function useDeleteApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisBatchV1NamespacesNamespaceJobsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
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
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisBatchV1NamespacesNamespaceJobsNameKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', 'PATCH'] as const
}

export function usePatchApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisBatchV1NamespacesNamespaceJobsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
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
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisBatchV1NamespacesNamespaceJobsNameStatusKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisBatchV1NamespacesNamespaceJobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceJobsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1NamespacesNamespaceJobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1NamespacesNamespaceJobsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameStatusKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status', 'PUT'] as const
}

export function usePutApisBatchV1NamespacesNamespaceJobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisBatchV1NamespacesNamespaceJobsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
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
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisBatchV1NamespacesNamespaceJobsNameStatusKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status', 'PATCH'] as const
}

export function usePatchApisBatchV1NamespacesNamespaceJobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisBatchV1NamespacesNamespaceJobsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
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
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.batch.v1
          .namespaces(params)
          .jobs(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisBatchV1WatchCronjobsKey() {
  return ['apis', '/apis/batch/v1/watch/cronjobs'] as const
}

export function useGetApisBatchV1WatchCronjobs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.watch.cronjobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchCronjobsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch.cronjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1WatchCronjobs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.watch.cronjobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchCronjobsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch.cronjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisBatchV1WatchJobsKey() {
  return ['apis', '/apis/batch/v1/watch/jobs'] as const
}

export function useGetApisBatchV1WatchJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.watch.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchJobsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1WatchJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.batch.v1.watch.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchJobsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisBatchV1WatchNamespacesNamespaceCronjobsKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/batch/v1/watch/namespaces/{namespace}/cronjobs', params] as const
}

export function useGetApisBatchV1WatchNamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchNamespacesNamespaceCronjobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch
          .namespaces(params)
          .cronjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1WatchNamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchNamespacesNamespaceCronjobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch
          .namespaces(params)
          .cronjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisBatchV1WatchNamespacesNamespaceCronjobsNameKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/watch/namespaces/{namespace}/cronjobs/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisBatchV1WatchNamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchNamespacesNamespaceCronjobsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch
          .namespaces(params)
          .cronjobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1WatchNamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchNamespacesNamespaceCronjobsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch
          .namespaces(params)
          .cronjobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisBatchV1WatchNamespacesNamespaceJobsKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/batch/v1/watch/namespaces/{namespace}/jobs', params] as const
}

export function useGetApisBatchV1WatchNamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchNamespacesNamespaceJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch
          .namespaces(params)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1WatchNamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchNamespacesNamespaceJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch
          .namespaces(params)
          .jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisBatchV1WatchNamespacesNamespaceJobsNameKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/watch/namespaces/{namespace}/jobs/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisBatchV1WatchNamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchNamespacesNamespaceJobsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch
          .namespaces(params)
          .jobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisBatchV1WatchNamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisBatchV1WatchNamespacesNamespaceJobsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.batch.v1.watch
          .namespaces(params)
          .jobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
