import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getPostCrmExports202609ExportAsyncKey() {
  return ['crm', '/crm/exports/2026-09/export/async', 'POST'] as const
}

export function usePostCrmExports202609ExportAsync<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['post']>[0]
      options?: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExports202609ExportAsyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.exports)['2026-09']['export']['async']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['post']>[0]
        options?: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['post']>[0]
            options?: Parameters<
              (typeof client.crm.exports)['2026-09']['export']['async']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.exports['2026-09'].export.async.post(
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

export function getGetCrmExports202609ExportAsyncTasksTaskIdStatusKey(
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>[0],
) {
  return ['crm', '/crm/exports/2026-09/export/async/tasks/{taskId}/status', params] as const
}

export function useGetCrmExports202609ExportAsyncTasksTaskIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExports202609ExportAsyncTasksTaskIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.exports['2026-09'].export.async
          .tasks(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExports202609ExportAsyncTasksTaskIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']['async']['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExports202609ExportAsyncTasksTaskIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.exports)['2026-09']['export']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.exports['2026-09'].export.async
          .tasks(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmExports202609ExportExportIdKey(
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']>[0],
) {
  return ['crm', '/crm/exports/2026-09/export/{exportId}', params] as const
}

export function useGetCrmExports202609ExportExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExports202609ExportExportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.exports['2026-09']
          .export(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExports202609ExportExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.exports)['2026-09']['export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExports202609ExportExportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.exports)['2026-09']['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.exports['2026-09']
          .export(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
