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

export function getArchivesKey() {
  return ['archives'] as const
}

export function getDocgenBatchJobsKey() {
  return ['docgen_batch_jobs'] as const
}

export function getDocgenBatchesKey() {
  return ['docgen_batches'] as const
}

export function getDocgenJobsKey() {
  return ['docgen_jobs'] as const
}

export function getDocgenTemplateJobsKey() {
  return ['docgen_template_jobs'] as const
}

export function getDocgenTemplatesKey() {
  return ['docgen_templates'] as const
}

export function getEnterpriseConfigurationsKey() {
  return ['enterprise_configurations'] as const
}

export function getEnterpriseHubsKey() {
  return ['enterprise_hubs'] as const
}

export function getExternalUsersKey() {
  return ['external_users'] as const
}

export function getHubCollaborationsKey() {
  return ['hub_collaborations'] as const
}

export function getHubDocumentBlocksKey() {
  return ['hub_document_blocks'] as const
}

export function getHubDocumentPagesKey() {
  return ['hub_document_pages'] as const
}

export function getHubItemsKey() {
  return ['hub_items'] as const
}

export function getHubsKey() {
  return ['hubs'] as const
}

export function getShieldListsKey() {
  return ['shield_lists'] as const
}

export function getDocgenTemplatesQueryKey(
  options: Parameters<typeof client.docgen_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_templates', '/docgen_templates', keyArgs] as const
}

export function getDocgenTemplatesQueryOptions(
  options: Parameters<typeof client.docgen_templates.get>[0],
) {
  return {
    queryKey: getDocgenTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.docgen_templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDocgenTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_templates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
          ReturnType<typeof getDocgenTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.docgen_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocgenTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.docgen_templates.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDocgenTemplatesMutationKey() {
  return ['docgen_templates', '/docgen_templates', 'POST'] as const
}

export function getPostDocgenTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.docgen_templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.docgen_templates.post>[0]
      options: Parameters<typeof client.docgen_templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocgenTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.docgen_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocgenTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.docgen_templates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.docgen_templates.post>[0]
            options: Parameters<typeof client.docgen_templates.post>[1]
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
  const mutationDefaults = getPostDocgenTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocgenTemplatesTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_templates>[0]>,
) {
  return ['docgen_templates', '/docgen_templates/{template_id}', toValue(params)] as const
}

export function getDocgenTemplatesTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_templates>[0]>,
  options: Parameters<ReturnType<typeof client.docgen_templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocgenTemplatesTemplateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docgen_templates(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocgenTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_templates>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocgenTemplatesTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocgenTemplatesTemplateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docgen_templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDocgenTemplatesTemplateIdMutationKey() {
  return ['docgen_templates', '/docgen_templates/{template_id}', 'DELETE'] as const
}

export function getDeleteDocgenTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.docgen_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[0]
      options: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocgenTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.docgen_templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocgenTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[0]
            options: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[1]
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
  const mutationDefaults = getDeleteDocgenTemplatesTemplateIdMutationOptions<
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

export function getDocgenTemplatesTemplateIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_templates>[0]>,
  options: Parameters<ReturnType<typeof client.docgen_templates>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'docgen_templates',
    '/docgen_templates/{template_id}/tags',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDocgenTemplatesTemplateIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_templates>[0]>,
  options: Parameters<ReturnType<typeof client.docgen_templates>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocgenTemplatesTemplateIdTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docgen_templates(toValue(params))
        .tags.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocgenTemplatesTemplateIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_templates>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocgenTemplatesTemplateIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_templates>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocgenTemplatesTemplateIdTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docgen_templates(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocgenJobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_jobs>[0]>,
) {
  return ['docgen_jobs', '/docgen_jobs/{job_id}', toValue(params)] as const
}

export function getDocgenJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_jobs>[0]>,
  options: Parameters<ReturnType<typeof client.docgen_jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocgenJobsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docgen_jobs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocgenJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_jobs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocgenJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocgenJobsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docgen_jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocgenJobsQueryKey(options: Parameters<typeof client.docgen_jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_jobs', '/docgen_jobs', keyArgs] as const
}

export function getDocgenJobsQueryOptions(options: Parameters<typeof client.docgen_jobs.get>[0]) {
  return {
    queryKey: getDocgenJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.docgen_jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDocgenJobs<
  TData = Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_jobs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getDocgenJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.docgen_jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocgenJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.docgen_jobs.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocgenTemplateJobsTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_template_jobs>[0]>,
  options: Parameters<ReturnType<typeof client.docgen_template_jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'docgen_template_jobs',
    '/docgen_template_jobs/{template_id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDocgenTemplateJobsTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_template_jobs>[0]>,
  options: Parameters<ReturnType<typeof client.docgen_template_jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocgenTemplateJobsTemplateIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docgen_template_jobs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocgenTemplateJobsTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_template_jobs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocgenTemplateJobsTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_template_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocgenTemplateJobsTemplateIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docgen_template_jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocgenBatchJobsBatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_batch_jobs>[0]>,
  options: Parameters<ReturnType<typeof client.docgen_batch_jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_batch_jobs', '/docgen_batch_jobs/{batch_id}', toValue(params), keyArgs] as const
}

export function getDocgenBatchJobsBatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_batch_jobs>[0]>,
  options: Parameters<ReturnType<typeof client.docgen_batch_jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocgenBatchJobsBatchIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docgen_batch_jobs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocgenBatchJobsBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docgen_batch_jobs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocgenBatchJobsBatchIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_batch_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocgenBatchJobsBatchIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docgen_batch_jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDocgenBatchesMutationKey() {
  return ['docgen_batches', '/docgen_batches', 'POST'] as const
}

export function getPostDocgenBatchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.docgen_batches.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.docgen_batches.post>[0]
      options: Parameters<typeof client.docgen_batches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocgenBatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.docgen_batches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocgenBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.docgen_batches.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.docgen_batches.post>[0]
            options: Parameters<typeof client.docgen_batches.post>[1]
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
  const mutationDefaults = getPostDocgenBatchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnterpriseConfigurationsEnterpriseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enterprise_configurations>[0]>,
  options: Parameters<ReturnType<typeof client.enterprise_configurations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enterprise_configurations',
    '/enterprise_configurations/{enterprise_id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getEnterpriseConfigurationsEnterpriseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enterprise_configurations>[0]>,
  options: Parameters<ReturnType<typeof client.enterprise_configurations>['get']>[0],
) {
  return {
    queryKey: computed(() => getEnterpriseConfigurationsEnterpriseIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enterprise_configurations(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnterpriseConfigurationsEnterpriseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enterprise_configurations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnterpriseConfigurationsEnterpriseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.enterprise_configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEnterpriseConfigurationsEnterpriseIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enterprise_configurations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHubsQueryKey(options: Parameters<typeof client.hubs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hubs', '/hubs', keyArgs] as const
}

export function getHubsQueryOptions(options: Parameters<typeof client.hubs.get>[0]) {
  return {
    queryKey: getHubsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hubs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHubs<
  TData = Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hubs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
          ReturnType<typeof getHubsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHubsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hubs.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostHubsMutationKey() {
  return ['hubs', '/hubs', 'POST'] as const
}

export function getPostHubsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hubs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hubs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hubs.post>[0]
      options: Parameters<typeof client.hubs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHubsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hubs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHubs<
  TError = Exclude<Awaited<ReturnType<typeof client.hubs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hubs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hubs.post>[0]
            options: Parameters<typeof client.hubs.post>[1]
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
  const mutationDefaults = getPostHubsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnterpriseHubsQueryKey(
  options: Parameters<typeof client.enterprise_hubs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprise_hubs', '/enterprise_hubs', keyArgs] as const
}

export function getEnterpriseHubsQueryOptions(
  options: Parameters<typeof client.enterprise_hubs.get>[0],
) {
  return {
    queryKey: getEnterpriseHubsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.enterprise_hubs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEnterpriseHubs<
  TData = Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_hubs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
          ReturnType<typeof getEnterpriseHubsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.enterprise_hubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnterpriseHubsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.enterprise_hubs.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHubsHubIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>) {
  return ['hubs', '/hubs/{hub_id}', toValue(params)] as const
}

export function getHubsHubIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>,
  options: Parameters<ReturnType<typeof client.hubs>['get']>[0],
) {
  return {
    queryKey: computed(() => getHubsHubIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hubs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHubsHubId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHubsHubIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hubs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHubsHubIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hubs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutHubsHubIdMutationKey() {
  return ['hubs', '/hubs/{hub_id}', 'PUT'] as const
}

export function getPutHubsHubIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hubs>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hubs>['put']>[0]
      options: Parameters<ReturnType<typeof client.hubs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutHubsHubIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hubs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHubsHubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hubs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hubs>['put']>[0]
            options: Parameters<ReturnType<typeof client.hubs>['put']>[1]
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
  const mutationDefaults = getPutHubsHubIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteHubsHubIdMutationKey() {
  return ['hubs', '/hubs/{hub_id}', 'DELETE'] as const
}

export function getDeleteHubsHubIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hubs>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hubs>['delete']>[0]
      options: Parameters<ReturnType<typeof client.hubs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHubsHubIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hubs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHubsHubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hubs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.hubs>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hubs>['delete']>[1]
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
  const mutationDefaults = getDeleteHubsHubIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostHubsHubIdCopyMutationKey() {
  return ['hubs', '/hubs/{hub_id}/copy', 'POST'] as const
}

export function getPostHubsHubIdCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hubs>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[0]
      options: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHubsHubIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hubs(toValue(params)).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHubsHubIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hubs>['copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[0]
            options: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[1]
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
  const mutationDefaults = getPostHubsHubIdCopyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHubCollaborationsQueryKey(
  options: Parameters<typeof client.hub_collaborations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hub_collaborations', '/hub_collaborations', keyArgs] as const
}

export function getHubCollaborationsQueryOptions(
  options: Parameters<typeof client.hub_collaborations.get>[0],
) {
  return {
    queryKey: getHubCollaborationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hub_collaborations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHubCollaborations<
  TData = Extract<
    Awaited<ReturnType<typeof client.hub_collaborations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_collaborations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.hub_collaborations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.hub_collaborations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHubCollaborationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_collaborations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHubCollaborationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hub_collaborations.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostHubCollaborationsMutationKey() {
  return ['hub_collaborations', '/hub_collaborations', 'POST'] as const
}

export function getPostHubCollaborationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_collaborations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hub_collaborations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hub_collaborations.post>[0]
      options: Parameters<typeof client.hub_collaborations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHubCollaborationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hub_collaborations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHubCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_collaborations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hub_collaborations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hub_collaborations.post>[0]
            options: Parameters<typeof client.hub_collaborations.post>[1]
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
  const mutationDefaults = getPostHubCollaborationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHubCollaborationsHubCollaborationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hub_collaborations>[0]>,
) {
  return [
    'hub_collaborations',
    '/hub_collaborations/{hub_collaboration_id}',
    toValue(params),
  ] as const
}

export function getHubCollaborationsHubCollaborationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hub_collaborations>[0]>,
  options: Parameters<ReturnType<typeof client.hub_collaborations>['get']>[0],
) {
  return {
    queryKey: computed(() => getHubCollaborationsHubCollaborationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hub_collaborations(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHubCollaborationsHubCollaborationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hub_collaborations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHubCollaborationsHubCollaborationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hub_collaborations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHubCollaborationsHubCollaborationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hub_collaborations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutHubCollaborationsHubCollaborationIdMutationKey() {
  return ['hub_collaborations', '/hub_collaborations/{hub_collaboration_id}', 'PUT'] as const
}

export function getPutHubCollaborationsHubCollaborationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hub_collaborations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[0]
      options: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutHubCollaborationsHubCollaborationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hub_collaborations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHubCollaborationsHubCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hub_collaborations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[0]
            options: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[1]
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
  const mutationDefaults = getPutHubCollaborationsHubCollaborationIdMutationOptions<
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

export function getDeleteHubCollaborationsHubCollaborationIdMutationKey() {
  return ['hub_collaborations', '/hub_collaborations/{hub_collaboration_id}', 'DELETE'] as const
}

export function getDeleteHubCollaborationsHubCollaborationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hub_collaborations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[0]
      options: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHubCollaborationsHubCollaborationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hub_collaborations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHubCollaborationsHubCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hub_collaborations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[1]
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
  const mutationDefaults = getDeleteHubCollaborationsHubCollaborationIdMutationOptions<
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

export function getHubItemsQueryKey(options: Parameters<typeof client.hub_items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hub_items', '/hub_items', keyArgs] as const
}

export function getHubItemsQueryOptions(options: Parameters<typeof client.hub_items.get>[0]) {
  return {
    queryKey: getHubItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hub_items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHubItems<
  TData = Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
          ReturnType<typeof getHubItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHubItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hub_items.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostHubsHubIdManageItemsMutationKey() {
  return ['hubs', '/hubs/{hub_id}/manage_items', 'POST'] as const
}

export function getPostHubsHubIdManageItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['manage_items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hubs>['manage_items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[0]
      options: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHubsHubIdManageItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hubs(toValue(params)).manage_items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHubsHubIdManageItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['manage_items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hubs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hubs>['manage_items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[0]
            options: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[1]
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
  const mutationDefaults = getPostHubsHubIdManageItemsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHubDocumentPagesQueryKey(
  options: Parameters<typeof client.hub_document_pages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hub_document_pages', '/hub_document_pages', keyArgs] as const
}

export function getHubDocumentPagesQueryOptions(
  options: Parameters<typeof client.hub_document_pages.get>[0],
) {
  return {
    queryKey: getHubDocumentPagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hub_document_pages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHubDocumentPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.hub_document_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_pages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.hub_document_pages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.hub_document_pages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHubDocumentPagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_document_pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHubDocumentPagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hub_document_pages.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHubDocumentBlocksQueryKey(
  options: Parameters<typeof client.hub_document_blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hub_document_blocks', '/hub_document_blocks', keyArgs] as const
}

export function getHubDocumentBlocksQueryOptions(
  options: Parameters<typeof client.hub_document_blocks.get>[0],
) {
  return {
    queryKey: getHubDocumentBlocksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hub_document_blocks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHubDocumentBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.hub_document_blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_blocks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.hub_document_blocks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.hub_document_blocks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHubDocumentBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_document_blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHubDocumentBlocksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hub_document_blocks.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShieldListsQueryKey() {
  return ['shield_lists', '/shield_lists'] as const
}

export function getShieldListsQueryOptions(options: Parameters<typeof client.shield_lists.get>[0]) {
  return {
    queryKey: getShieldListsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shield_lists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShieldLists<
  TData = Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shield_lists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
          ReturnType<typeof getShieldListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShieldListsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shield_lists.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostShieldListsMutationKey() {
  return ['shield_lists', '/shield_lists', 'POST'] as const
}

export function getPostShieldListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shield_lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shield_lists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shield_lists.post>[0]
      options: Parameters<typeof client.shield_lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShieldListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shield_lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShieldLists<
  TError = Exclude<Awaited<ReturnType<typeof client.shield_lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shield_lists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shield_lists.post>[0]
            options: Parameters<typeof client.shield_lists.post>[1]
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
  const mutationDefaults = getPostShieldListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShieldListsShieldListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shield_lists>[0]>,
) {
  return ['shield_lists', '/shield_lists/{shield_list_id}', toValue(params)] as const
}

export function getShieldListsShieldListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shield_lists>[0]>,
  options: Parameters<ReturnType<typeof client.shield_lists>['get']>[0],
) {
  return {
    queryKey: computed(() => getShieldListsShieldListIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shield_lists(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShieldListsShieldListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shield_lists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShieldListsShieldListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shield_lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShieldListsShieldListIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shield_lists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutShieldListsShieldListIdMutationKey() {
  return ['shield_lists', '/shield_lists/{shield_list_id}', 'PUT'] as const
}

export function getPutShieldListsShieldListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.shield_lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shield_lists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shield_lists>['put']>[0]
      options: Parameters<ReturnType<typeof client.shield_lists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShieldListsShieldListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shield_lists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShieldListsShieldListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shield_lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shield_lists>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.shield_lists>['put']>[0]
            options: Parameters<ReturnType<typeof client.shield_lists>['put']>[1]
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
  const mutationDefaults = getPutShieldListsShieldListIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteShieldListsShieldListIdMutationKey() {
  return ['shield_lists', '/shield_lists/{shield_list_id}', 'DELETE'] as const
}

export function getDeleteShieldListsShieldListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.shield_lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shield_lists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shield_lists>['delete']>[0]
      options: Parameters<ReturnType<typeof client.shield_lists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShieldListsShieldListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shield_lists(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShieldListsShieldListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shield_lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shield_lists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.shield_lists>['delete']>[0]
            options: Parameters<ReturnType<typeof client.shield_lists>['delete']>[1]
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
  const mutationDefaults = getDeleteShieldListsShieldListIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getArchivesQueryKey(options: Parameters<typeof client.archives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archives', '/archives', keyArgs] as const
}

export function getArchivesQueryOptions(options: Parameters<typeof client.archives.get>[0]) {
  return {
    queryKey: getArchivesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archives.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArchives<
  TData = Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
          ReturnType<typeof getArchivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchivesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archives.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostArchivesMutationKey() {
  return ['archives', '/archives', 'POST'] as const
}

export function getPostArchivesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.archives.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.archives.post>[0]
      options: Parameters<typeof client.archives.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArchivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.archives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArchives<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.archives.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.archives.post>[0]
            options: Parameters<typeof client.archives.post>[1]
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
  const mutationDefaults = getPostArchivesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutArchivesArchiveIdMutationKey() {
  return ['archives', '/archives/{archive_id}', 'PUT'] as const
}

export function getPutArchivesArchiveIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.archives>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.archives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.archives>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.archives>['put']>[0]
      options: Parameters<ReturnType<typeof client.archives>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutArchivesArchiveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.archives(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutArchivesArchiveId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.archives>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.archives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.archives>['put']>[0]
            options: Parameters<ReturnType<typeof client.archives>['put']>[1]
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
  const mutationDefaults = getPutArchivesArchiveIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteArchivesArchiveIdMutationKey() {
  return ['archives', '/archives/{archive_id}', 'DELETE'] as const
}

export function getDeleteArchivesArchiveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.archives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.archives>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.archives>['delete']>[0]
      options: Parameters<ReturnType<typeof client.archives>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteArchivesArchiveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.archives(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteArchivesArchiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.archives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.archives>['delete']>[0]
            options: Parameters<ReturnType<typeof client.archives>['delete']>[1]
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
  const mutationDefaults = getDeleteArchivesArchiveIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExternalUsersSubmitDeleteJobMutationKey() {
  return ['external_users', '/external_users/submit_delete_job', 'POST'] as const
}

export function getPostExternalUsersSubmitDeleteJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.external_users.submit_delete_job.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.external_users.submit_delete_job.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.external_users.submit_delete_job.post>[0]
      options: Parameters<typeof client.external_users.submit_delete_job.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExternalUsersSubmitDeleteJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.external_users.submit_delete_job.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExternalUsersSubmitDeleteJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.external_users.submit_delete_job.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.external_users.submit_delete_job.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.external_users.submit_delete_job.post>[0]
            options: Parameters<typeof client.external_users.submit_delete_job.post>[1]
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
  const mutationDefaults = getPostExternalUsersSubmitDeleteJobMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
