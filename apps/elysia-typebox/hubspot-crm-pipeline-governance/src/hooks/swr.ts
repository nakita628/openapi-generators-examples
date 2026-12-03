import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmPipelinesRules202609ObjectTypeIdPipelineIdKey(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
) {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
    params,
    params2,
  ] as const
}

export function useGetCrmPipelinesRules202609ObjectTypeIdPipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesRules202609ObjectTypeIdPipelineIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelinesRules202609ObjectTypeIdPipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesRules202609ObjectTypeIdPipelineIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdKey() {
  return ['crm', '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}', 'PUT'] as const
}

export function usePutCrmPipelinesRules202609ObjectTypeIdPipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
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
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmPipelinesRules202609ObjectTypeIdPipelineIdKey() {
  return ['crm', '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}', 'DELETE'] as const
}

export function useDeleteCrmPipelinesRules202609ObjectTypeIdPipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmPipelinesRules202609ObjectTypeIdPipelineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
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
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmPipelinesRules202609ObjectTypeIdPipelineIdKey() {
  return ['crm', '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}', 'PATCH'] as const
}

export function usePatchCrmPipelinesRules202609ObjectTypeIdPipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmPipelinesRules202609ObjectTypeIdPipelineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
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
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStartKey() {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/approvals/start',
    'POST',
  ] as const
}

export function usePostCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
        >['approvals']['start']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
            >['approvals']['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
          >['approvals']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
          >['approvals']['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
            >['approvals']['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
          >['approvals']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
          >['approvals']['start']['post']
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
                ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
              >['approvals']['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
              >['approvals']['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          .approvals.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdKey(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
  >[0],
) {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/approvals/{objectId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdKey(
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
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          .approvals(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdKey(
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
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          .approvals(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsKey(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
) {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/stage-edit-permissions',
    params,
    params2,
  ] as const
}

export function useGetCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
        >['stage-edit-permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
            >['stage-edit-permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
      >['stage-edit-permissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsKey(
            params,
            params2,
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
              ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
            >['stage-edit-permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          ['stage-edit-permissions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
        >['stage-edit-permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
            >['stage-edit-permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
      >['stage-edit-permissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsKey(
            params,
            params2,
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
              ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
            >['stage-edit-permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          ['stage-edit-permissions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsKey() {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/stage-edit-permissions',
    'PUT',
  ] as const
}

export function usePutCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
        >['stage-edit-permissions']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
            >['stage-edit-permissions']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
          >['stage-edit-permissions']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
          >['stage-edit-permissions']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
            >['stage-edit-permissions']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
          >['stage-edit-permissions']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
          >['stage-edit-permissions']['put']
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
                ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
              >['stage-edit-permissions']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
              >['stage-edit-permissions']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](params)(params2)
          ['stage-edit-permissions'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
