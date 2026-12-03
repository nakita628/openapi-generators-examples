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

export function getCrmPipelines202609ObjectTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
) {
  return ['crm', '/crm/pipelines/2026-09/{objectType}', toValue(params)] as const
}

export function getCrmPipelines202609ObjectTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmPipelines202609ObjectTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelines202609ObjectType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPipelines202609ObjectTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmPipelines202609ObjectTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipelines['2026-09'](toValue(params)).get({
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

export function getPostCrmPipelines202609ObjectTypeMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}', 'POST'] as const
}

export function getPostCrmPipelines202609ObjectTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmPipelines202609ObjectTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmPipelines202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[1]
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
  const mutationDefaults = getPostCrmPipelines202609ObjectTypeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmPipelines202609ObjectTypePipelineIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmPipelines202609ObjectTypePipelineIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelines202609ObjectTypePipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmPipelines202609ObjectTypePipelineIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCrmPipelines202609ObjectTypePipelineIdMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', 'PUT'] as const
}

export function getPutCrmPipelines202609ObjectTypePipelineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmPipelines202609ObjectTypePipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      ).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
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
  const mutationDefaults = getPutCrmPipelines202609ObjectTypePipelineIdMutationOptions<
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

export function getDeleteCrmPipelines202609ObjectTypePipelineIdMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', 'DELETE'] as const
}

export function getDeleteCrmPipelines202609ObjectTypePipelineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmPipelines202609ObjectTypePipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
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
  const mutationDefaults = getDeleteCrmPipelines202609ObjectTypePipelineIdMutationOptions<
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

export function getPatchCrmPipelines202609ObjectTypePipelineIdMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', 'PATCH'] as const
}

export function getPatchCrmPipelines202609ObjectTypePipelineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmPipelines202609ObjectTypePipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      ).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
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
  const mutationDefaults = getPatchCrmPipelines202609ObjectTypePipelineIdMutationOptions<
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

export function getCrmPipelines202609ObjectTypePipelineIdAuditQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/audit',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdAuditQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmPipelines202609ObjectTypePipelineIdAuditQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      ).audit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelines202609ObjectTypePipelineIdAudit<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdAuditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmPipelines202609ObjectTypePipelineIdAuditQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
          toValue(params2),
        ).audit.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmPipelines202609ObjectTypePipelineIdStagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdStagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmPipelines202609ObjectTypePipelineIdStagesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      ).stages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelines202609ObjectTypePipelineIdStages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmPipelines202609ObjectTypePipelineIdStagesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
          toValue(params2),
        ).stages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCrmPipelines202609ObjectTypePipelineIdStagesMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages', 'POST'] as const
}

export function getPostCrmPipelines202609ObjectTypePipelineIdStagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmPipelines202609ObjectTypePipelineIdStagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      ).stages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmPipelines202609ObjectTypePipelineIdStages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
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
  const mutationDefaults = getPostCrmPipelines202609ObjectTypePipelineIdStagesMutationOptions<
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

export function getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      )
        .stages(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
          toValue(params2),
        )
          .stages(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey() {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    'PUT',
  ] as const
}

export function getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      )
        .stages(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey() {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    'DELETE',
  ] as const
}

export function getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      )
        .stages(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey() {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    'PATCH',
  ] as const
}

export function getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      )
        .stages(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}/audit',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
    >['audit']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
        toValue(params2),
      )
        .stages(toValue(params3))
        .audit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelines202609ObjectTypePipelineIdStagesStageIdAudit<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['audit']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.pipelines)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
      >['audit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipelines['2026-09'](toValue(params))(
          toValue(params2),
        )
          .stages(toValue(params3))
          .audit.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
