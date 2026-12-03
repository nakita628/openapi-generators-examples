import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getDocgenTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_templates.get>>['error'], null>,
>(options: Parameters<typeof client.docgen_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocgenTemplatesQueryKey>
  >({
    queryKey: getDocgenTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.docgen_templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocgenTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_templates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.docgen_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDocgenTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocgenTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_templates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.docgen_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDocgenTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.docgen_templates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.docgen_templates.post>[0]
          options: Parameters<typeof client.docgen_templates.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.docgen_templates>[0],
) {
  return ['docgen_templates', '/docgen_templates/{template_id}', params] as const
}

export function getDocgenTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_templates>[0],
  options: Parameters<ReturnType<typeof client.docgen_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocgenTemplatesTemplateIdQueryKey>
  >({
    queryKey: getDocgenTemplatesTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docgen_templates(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.docgen_templates>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenTemplatesTemplateIdQueryKey>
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
      ...getDocgenTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocgenTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_templates>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDocgenTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.docgen_templates>[0]) {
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
      const { data, error } = await client.docgen_templates(params).delete(body, options)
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
  params: Parameters<typeof client.docgen_templates>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.docgen_templates>[0],
  options: Parameters<ReturnType<typeof client.docgen_templates>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_templates', '/docgen_templates/{template_id}/tags', params, keyArgs] as const
}

export function getDocgenTemplatesTemplateIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_templates>[0],
  options: Parameters<ReturnType<typeof client.docgen_templates>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocgenTemplatesTemplateIdTagsQueryKey>
  >({
    queryKey: getDocgenTemplatesTemplateIdTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docgen_templates(params)
        .tags.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.docgen_templates>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenTemplatesTemplateIdTagsQueryKey>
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
      ...getDocgenTemplatesTemplateIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocgenTemplatesTemplateIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_templates>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenTemplatesTemplateIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_templates>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDocgenTemplatesTemplateIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocgenJobsJobIdQueryKey(params: Parameters<typeof client.docgen_jobs>[0]) {
  return ['docgen_jobs', '/docgen_jobs/{job_id}', params] as const
}

export function getDocgenJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_jobs>[0],
  options: Parameters<ReturnType<typeof client.docgen_jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocgenJobsJobIdQueryKey>
  >({
    queryKey: getDocgenJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docgen_jobs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.docgen_jobs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDocgenJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocgenJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_jobs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDocgenJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocgenJobsQueryKey(options: Parameters<typeof client.docgen_jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_jobs', '/docgen_jobs', keyArgs] as const
}

export function getDocgenJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_jobs.get>>['error'], null>,
>(options: Parameters<typeof client.docgen_jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocgenJobsQueryKey>
  >({
    queryKey: getDocgenJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.docgen_jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocgenJobs<
  TData = Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_jobs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.docgen_jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDocgenJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocgenJobs<
  TData = Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_jobs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.docgen_jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDocgenJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocgenTemplateJobsTemplateIdQueryKey(
  params: Parameters<typeof client.docgen_template_jobs>[0],
  options: Parameters<ReturnType<typeof client.docgen_template_jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_template_jobs', '/docgen_template_jobs/{template_id}', params, keyArgs] as const
}

export function getDocgenTemplateJobsTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_template_jobs>[0],
  options: Parameters<ReturnType<typeof client.docgen_template_jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocgenTemplateJobsTemplateIdQueryKey>
  >({
    queryKey: getDocgenTemplateJobsTemplateIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docgen_template_jobs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.docgen_template_jobs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenTemplateJobsTemplateIdQueryKey>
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
      ...getDocgenTemplateJobsTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocgenTemplateJobsTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_template_jobs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenTemplateJobsTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_template_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDocgenTemplateJobsTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocgenBatchJobsBatchIdQueryKey(
  params: Parameters<typeof client.docgen_batch_jobs>[0],
  options: Parameters<ReturnType<typeof client.docgen_batch_jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_batch_jobs', '/docgen_batch_jobs/{batch_id}', params, keyArgs] as const
}

export function getDocgenBatchJobsBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_batch_jobs>[0],
  options: Parameters<ReturnType<typeof client.docgen_batch_jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocgenBatchJobsBatchIdQueryKey>
  >({
    queryKey: getDocgenBatchJobsBatchIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docgen_batch_jobs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.docgen_batch_jobs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenBatchJobsBatchIdQueryKey>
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
      ...getDocgenBatchJobsBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocgenBatchJobsBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_batch_jobs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocgenBatchJobsBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.docgen_batch_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDocgenBatchJobsBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.docgen_batches.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.docgen_batches.post>[0]
          options: Parameters<typeof client.docgen_batches.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.enterprise_configurations>[0],
  options: Parameters<ReturnType<typeof client.enterprise_configurations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enterprise_configurations',
    '/enterprise_configurations/{enterprise_id}',
    params,
    keyArgs,
  ] as const
}

export function getEnterpriseConfigurationsEnterpriseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_configurations>[0],
  options: Parameters<ReturnType<typeof client.enterprise_configurations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterpriseConfigurationsEnterpriseIdQueryKey>
  >({
    queryKey: getEnterpriseConfigurationsEnterpriseIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprise_configurations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.enterprise_configurations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseConfigurationsEnterpriseIdQueryKey>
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
      ...getEnterpriseConfigurationsEnterpriseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnterpriseConfigurationsEnterpriseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_configurations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseConfigurationsEnterpriseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.enterprise_configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEnterpriseConfigurationsEnterpriseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHubsQueryKey(options: Parameters<typeof client.hubs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hubs', '/hubs', keyArgs] as const
}

export function getHubsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hubs.get>>['error'], null>,
>(options: Parameters<typeof client.hubs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHubsQueryKey>
  >({
    queryKey: getHubsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hubs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHubs<
  TData = Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hubs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHubsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHubsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHubs<
  TData = Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hubs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHubsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHubsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.hubs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.hubs.post>[0]
          options: Parameters<typeof client.hubs.post>[1]
        },
        TOnMutateResult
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

export function getEnterpriseHubsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_hubs.get>>['error'], null>,
>(options: Parameters<typeof client.enterprise_hubs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnterpriseHubsQueryKey>
  >({
    queryKey: getEnterpriseHubsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.enterprise_hubs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnterpriseHubs<
  TData = Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_hubs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseHubsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.enterprise_hubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEnterpriseHubsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnterpriseHubs<
  TData = Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_hubs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseHubsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.enterprise_hubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEnterpriseHubsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHubsHubIdQueryKey(params: Parameters<typeof client.hubs>[0]) {
  return ['hubs', '/hubs/{hub_id}', params] as const
}

export function getHubsHubIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hubs>[0],
  options: Parameters<ReturnType<typeof client.hubs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHubsHubIdQueryKey>
  >({
    queryKey: getHubsHubIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hubs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHubsHubId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hubs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHubsHubIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hubs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHubsHubIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHubsHubId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hubs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHubsHubIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hubs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHubsHubIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutHubsHubIdMutationKey() {
  return ['hubs', '/hubs/{hub_id}', 'PUT'] as const
}

export function getPutHubsHubIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hubs>[0]) {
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
      const { data, error } = await client.hubs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHubsHubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.hubs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.hubs>[0]) {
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
      const { data, error } = await client.hubs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHubsHubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.hubs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.hubs>[0]) {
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
      const { data, error } = await client.hubs(params).copy.post(body, options)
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
  params: Parameters<typeof client.hubs>[0],
  options?: {
    mutation?: Omit<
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

export function getHubCollaborationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.hub_collaborations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_collaborations.get>>['error'], null>,
>(options: Parameters<typeof client.hub_collaborations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hub_collaborations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHubCollaborationsQueryKey>
  >({
    queryKey: getHubCollaborationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hub_collaborations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hub_collaborations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHubCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_collaborations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHubCollaborationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHubCollaborations<
  TData = Extract<
    Awaited<ReturnType<typeof client.hub_collaborations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_collaborations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hub_collaborations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHubCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_collaborations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHubCollaborationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.hub_collaborations>[0],
) {
  return ['hub_collaborations', '/hub_collaborations/{hub_collaboration_id}', params] as const
}

export function getHubCollaborationsHubCollaborationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub_collaborations>[0],
  options: Parameters<ReturnType<typeof client.hub_collaborations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHubCollaborationsHubCollaborationIdQueryKey>
  >({
    queryKey: getHubCollaborationsHubCollaborationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hub_collaborations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.hub_collaborations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHubCollaborationsHubCollaborationIdQueryKey>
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
      ...getHubCollaborationsHubCollaborationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHubCollaborationsHubCollaborationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub_collaborations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHubCollaborationsHubCollaborationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hub_collaborations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getHubCollaborationsHubCollaborationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.hub_collaborations>[0]) {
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
      const { data, error } = await client.hub_collaborations(params).put(body, options)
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
  params: Parameters<typeof client.hub_collaborations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.hub_collaborations>[0]) {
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
      const { data, error } = await client.hub_collaborations(params).delete(body, options)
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
  params: Parameters<typeof client.hub_collaborations>[0],
  options?: {
    mutation?: Omit<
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

export function getHubItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_items.get>>['error'], null>,
>(options: Parameters<typeof client.hub_items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHubItemsQueryKey>
  >({
    queryKey: getHubItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hub_items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHubItems<
  TData = Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHubItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHubItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHubItems<
  TData = Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHubItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHubItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.hubs>[0]) {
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
      const { data, error } = await client.hubs(params).manage_items.post(body, options)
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
  params: Parameters<typeof client.hubs>[0],
  options?: {
    mutation?: Omit<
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

export function getHubDocumentPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.hub_document_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_pages.get>>['error'], null>,
>(options: Parameters<typeof client.hub_document_pages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hub_document_pages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHubDocumentPagesQueryKey>
  >({
    queryKey: getHubDocumentPagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hub_document_pages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hub_document_pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHubDocumentPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_document_pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHubDocumentPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHubDocumentPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.hub_document_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_pages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hub_document_pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHubDocumentPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_document_pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHubDocumentPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHubDocumentBlocksQueryKey(
  options: Parameters<typeof client.hub_document_blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hub_document_blocks', '/hub_document_blocks', keyArgs] as const
}

export function getHubDocumentBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.hub_document_blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_blocks.get>>['error'], null>,
>(options: Parameters<typeof client.hub_document_blocks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hub_document_blocks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHubDocumentBlocksQueryKey>
  >({
    queryKey: getHubDocumentBlocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hub_document_blocks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.hub_document_blocks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHubDocumentBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_document_blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHubDocumentBlocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHubDocumentBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.hub_document_blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_blocks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.hub_document_blocks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHubDocumentBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hub_document_blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHubDocumentBlocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShieldListsQueryKey() {
  return ['shield_lists', '/shield_lists'] as const
}

export function getShieldListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shield_lists.get>>['error'], null>,
>(options: Parameters<typeof client.shield_lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShieldListsQueryKey>
  >({
    queryKey: getShieldListsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shield_lists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShieldLists<
  TData = Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shield_lists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShieldListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShieldListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShieldLists<
  TData = Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shield_lists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShieldListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shield_lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShieldListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.shield_lists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.shield_lists.post>[0]
          options: Parameters<typeof client.shield_lists.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.shield_lists>[0],
) {
  return ['shield_lists', '/shield_lists/{shield_list_id}', params] as const
}

export function getShieldListsShieldListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_lists>[0],
  options: Parameters<ReturnType<typeof client.shield_lists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShieldListsShieldListIdQueryKey>
  >({
    queryKey: getShieldListsShieldListIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shield_lists(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.shield_lists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldListsShieldListIdQueryKey>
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
      ...getShieldListsShieldListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShieldListsShieldListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_lists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShieldListsShieldListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shield_lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getShieldListsShieldListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.shield_lists>[0]) {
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
      const { data, error } = await client.shield_lists(params).put(body, options)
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
  params: Parameters<typeof client.shield_lists>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.shield_lists>[0]) {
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
      const { data, error } = await client.shield_lists(params).delete(body, options)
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
  params: Parameters<typeof client.shield_lists>[0],
  options?: {
    mutation?: Omit<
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

export function getArchivesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.get>>['error'], null>,
>(options: Parameters<typeof client.archives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchivesQueryKey>
  >({
    queryKey: getArchivesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archives.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArchives<
  TData = Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getArchivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArchives<
  TData = Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getArchivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.archives.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.archives.post>[0]
          options: Parameters<typeof client.archives.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.archives>[0]) {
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
      const { data, error } = await client.archives(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutArchivesArchiveId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.archives>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.archives>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.archives>[0]) {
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
      const { data, error } = await client.archives(params).delete(body, options)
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
  params: Parameters<typeof client.archives>[0],
  options?: {
    mutation?: Omit<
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
