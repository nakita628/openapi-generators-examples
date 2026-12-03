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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmPipelinesRules202609ObjectTypeIdPipelineIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
) {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCrmPipelinesRules202609ObjectTypeIdPipelineIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmPipelinesRules202609ObjectTypeIdPipelineIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm['pipelines-rules']
        ['2026-09'](toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelinesRules202609ObjectTypeIdPipelineId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPipelinesRules202609ObjectTypeIdPipelineIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmPipelinesRules202609ObjectTypeIdPipelineIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationKey() {
  return ['crm', '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}', 'PUT'] as const
}

export function getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['pipelines-rules']
        ['2026-09'](toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmPipelinesRules202609ObjectTypeIdPipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['put']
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
  const mutationDefaults = getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationOptions<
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

export function getDeleteCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationKey() {
  return ['crm', '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}', 'DELETE'] as const
}

export function getDeleteCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['pipelines-rules']
        ['2026-09'](toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['delete']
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
  const mutationDefaults = getDeleteCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationOptions<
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

export function getPatchCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationKey() {
  return ['crm', '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}', 'PATCH'] as const
}

export function getPatchCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['pipelines-rules']
        ['2026-09'](toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmPipelinesRules202609ObjectTypeIdPipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['patch']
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
  const mutationDefaults = getPatchCrmPipelinesRules202609ObjectTypeIdPipelineIdMutationOptions<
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

export function getPostCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStartMutationKey() {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/approvals/start',
    'POST',
  ] as const
}

export function getPostCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStartMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['pipelines-rules']
        ['2026-09'](toValue(params))(toValue(params2))
        .approvals.start.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStartMutationOptions<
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

export function getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
    >[0]
  >,
) {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/approvals/{objectId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm['pipelines-rules']
        ['2026-09'](toValue(params))(toValue(params2))
        .approvals(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
                  >['approvals']
                >['get']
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
                  ReturnType<
                    ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
                  >['approvals']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>['approvals']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](toValue(params))(toValue(params2))
          .approvals(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
) {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/stage-edit-permissions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
    >['stage-edit-permissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm['pipelines-rules']
        ['2026-09'](toValue(params))(toValue(params2))
        ['stage-edit-permissions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
        >['stage-edit-permissions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>
      >['stage-edit-permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm['pipelines-rules']
          ['2026-09'](toValue(params))(toValue(params2))
          ['stage-edit-permissions'].get({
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

export function getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsMutationKey() {
  return [
    'crm',
    '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/stage-edit-permissions',
    'PUT',
  ] as const
}

export function getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['pipelines-rules']
        ['2026-09'](toValue(params))(toValue(params2))
        ['stage-edit-permissions'].put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['pipelines-rules']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['pipelines-rules']['2026-09']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsMutationOptions<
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
