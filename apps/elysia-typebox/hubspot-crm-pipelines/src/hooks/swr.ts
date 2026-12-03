import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmPipelines202609ObjectTypeKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
) {
  return ['crm', '/crm/pipelines/2026-09/{objectType}', params] as const
}

export function useGetCrmPipelines202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelines202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmPipelines202609ObjectTypeKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}', 'POST'] as const
}

export function usePostCrmPipelines202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmPipelines202609ObjectTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines['2026-09'](params).post(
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

export function getGetCrmPipelines202609ObjectTypePipelineIdKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', params, params2] as const
}

export function useGetCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.pipelines['2026-09'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.pipelines['2026-09'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmPipelines202609ObjectTypePipelineIdKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', 'PUT'] as const
}

export function usePutCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmPipelines202609ObjectTypePipelineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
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
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).put(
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

export function getDeleteCrmPipelines202609ObjectTypePipelineIdKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', 'DELETE'] as const
}

export function useDeleteCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmPipelines202609ObjectTypePipelineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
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
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).delete(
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

export function getPatchCrmPipelines202609ObjectTypePipelineIdKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', 'PATCH'] as const
}

export function usePatchCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmPipelines202609ObjectTypePipelineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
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
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).patch(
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

export function getGetCrmPipelines202609ObjectTypePipelineIdAuditKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}/audit', params, params2] as const
}

export function useGetCrmPipelines202609ObjectTypePipelineIdAudit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdAuditKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.pipelines['2026-09'](params)(params2).audit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelines202609ObjectTypePipelineIdAudit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdAuditKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.pipelines['2026-09'](params)(params2).audit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmPipelines202609ObjectTypePipelineIdStagesKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages',
    params,
    params2,
  ] as const
}

export function useGetCrmPipelines202609ObjectTypePipelineIdStages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdStagesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.pipelines['2026-09'](params)(params2).stages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelines202609ObjectTypePipelineIdStages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdStagesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.pipelines['2026-09'](params)(params2).stages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmPipelines202609ObjectTypePipelineIdStagesKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages', 'POST'] as const
}

export function usePostCrmPipelines202609ObjectTypePipelineIdStages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmPipelines202609ObjectTypePipelineIdStagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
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
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).stages.post(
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

export function getGetCrmPipelines202609ObjectTypePipelineIdStagesStageIdKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdStagesStageIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
          .stages(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdStagesStageIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
          .stages(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdKey() {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    'PUT',
  ] as const
}

export function usePutCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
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
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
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
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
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
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
          .stages(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdKey() {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    'DELETE',
  ] as const
}

export function useDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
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
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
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
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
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
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
          .stages(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdKey() {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    'PATCH',
  ] as const
}

export function usePatchCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['patch']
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
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
          .stages(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}/audit',
    params,
    params2,
    params3,
  ] as const
}

export function useGetCrmPipelines202609ObjectTypePipelineIdStagesStageIdAudit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['audit']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['audit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
      >['audit']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['audit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
          .stages(params3)
          .audit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelines202609ObjectTypePipelineIdStagesStageIdAudit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['audit']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['audit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
      >['audit']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['audit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
          .stages(params3)
          .audit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
