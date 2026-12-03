import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetDocgenTemplatesKey(
  options: Parameters<typeof client.docgen_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_templates', '/docgen_templates', keyArgs] as const
}

export function useGetDocgenTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_templates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.docgen_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocgenTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_templates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.docgen_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.docgen_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDocgenTemplatesKey() {
  return ['docgen_templates', '/docgen_templates', 'POST'] as const
}

export function usePostDocgenTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.docgen_templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.docgen_templates.post>[0]
      options: Parameters<typeof client.docgen_templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocgenTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.docgen_templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.docgen_templates.post>[0]
        options: Parameters<typeof client.docgen_templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.docgen_templates.post>[0]
            options: Parameters<typeof client.docgen_templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.docgen_templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocgenTemplatesTemplateIdKey(
  params: Parameters<typeof client.docgen_templates>[0],
) {
  return ['docgen_templates', '/docgen_templates/{template_id}', params] as const
}

export function useGetDocgenTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_templates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocgenTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_templates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDocgenTemplatesTemplateIdKey() {
  return ['docgen_templates', '/docgen_templates/{template_id}', 'DELETE'] as const
}

export function useDeleteDocgenTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[0]
        options: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDocgenTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[0]
        options: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[0]
            options: Parameters<ReturnType<typeof client.docgen_templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.docgen_templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocgenTemplatesTemplateIdTagsKey(
  params: Parameters<typeof client.docgen_templates>[0],
  options: Parameters<ReturnType<typeof client.docgen_templates>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_templates', '/docgen_templates/{template_id}/tags', params, keyArgs] as const
}

export function useGetDocgenTemplatesTemplateIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_templates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_templates>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenTemplatesTemplateIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_templates(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocgenTemplatesTemplateIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_templates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_templates>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenTemplatesTemplateIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_templates>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_templates(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocgenJobsJobIdKey(params: Parameters<typeof client.docgen_jobs>[0]) {
  return ['docgen_jobs', '/docgen_jobs/{job_id}', params] as const
}

export function useGetDocgenJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocgenJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocgenJobsKey(options: Parameters<typeof client.docgen_jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_jobs', '/docgen_jobs', keyArgs] as const
}

export function useGetDocgenJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_jobs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.docgen_jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocgenJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_jobs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.docgen_jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.docgen_jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocgenTemplateJobsTemplateIdKey(
  params: Parameters<typeof client.docgen_template_jobs>[0],
  options: Parameters<ReturnType<typeof client.docgen_template_jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_template_jobs', '/docgen_template_jobs/{template_id}', params, keyArgs] as const
}

export function useGetDocgenTemplateJobsTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_template_jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_template_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenTemplateJobsTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_template_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocgenTemplateJobsTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_template_jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_template_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenTemplateJobsTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_template_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_template_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocgenBatchJobsBatchIdKey(
  params: Parameters<typeof client.docgen_batch_jobs>[0],
  options: Parameters<ReturnType<typeof client.docgen_batch_jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docgen_batch_jobs', '/docgen_batch_jobs/{batch_id}', params, keyArgs] as const
}

export function useGetDocgenBatchJobsBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_batch_jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_batch_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenBatchJobsBatchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_batch_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocgenBatchJobsBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docgen_batch_jobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.docgen_batch_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocgenBatchJobsBatchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docgen_batch_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docgen_batch_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDocgenBatchesKey() {
  return ['docgen_batches', '/docgen_batches', 'POST'] as const
}

export function usePostDocgenBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.docgen_batches.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.docgen_batches.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.docgen_batches.post>[0]
      options: Parameters<typeof client.docgen_batches.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocgenBatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.docgen_batches.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.docgen_batches.post>[0]
        options: Parameters<typeof client.docgen_batches.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.docgen_batches.post>[0]
            options: Parameters<typeof client.docgen_batches.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.docgen_batches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnterpriseConfigurationsEnterpriseIdKey(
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

export function useGetEnterpriseConfigurationsEnterpriseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_configurations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.enterprise_configurations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseConfigurationsEnterpriseIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprise_configurations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterpriseConfigurationsEnterpriseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_configurations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.enterprise_configurations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseConfigurationsEnterpriseIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprise_configurations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHubsKey(options: Parameters<typeof client.hubs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hubs', '/hubs', keyArgs] as const
}

export function useGetHubs<
  TError = Exclude<Awaited<ReturnType<typeof client.hubs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hubs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHubsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hubs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubs<
  TError = Exclude<Awaited<ReturnType<typeof client.hubs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hubs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHubsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hubs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hubs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHubsKey() {
  return ['hubs', '/hubs', 'POST'] as const
}

export function usePostHubs<
  TError = Exclude<Awaited<ReturnType<typeof client.hubs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hubs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hubs.post>[0]
      options: Parameters<typeof client.hubs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHubsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hubs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hubs.post>[0]
        options: Parameters<typeof client.hubs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hubs.post>[0]
            options: Parameters<typeof client.hubs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hubs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnterpriseHubsKey(options: Parameters<typeof client.enterprise_hubs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprise_hubs', '/enterprise_hubs', keyArgs] as const
}

export function useGetEnterpriseHubs<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_hubs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.enterprise_hubs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseHubsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprise_hubs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterpriseHubs<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_hubs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.enterprise_hubs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseHubsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.enterprise_hubs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprise_hubs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHubsHubIdKey(params: Parameters<typeof client.hubs>[0]) {
  return ['hubs', '/hubs/{hub_id}', params] as const
}

export function useGetHubsHubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hubs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hubs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHubsHubIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hubs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubsHubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hubs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hubs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHubsHubIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.hubs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hubs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutHubsHubIdKey() {
  return ['hubs', '/hubs/{hub_id}', 'PUT'] as const
}

export function usePutHubsHubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.hubs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.hubs>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hubs>['put']>[0]
        options: Parameters<ReturnType<typeof client.hubs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutHubsHubIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.hubs>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hubs>['put']>[0]
        options: Parameters<ReturnType<typeof client.hubs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.hubs>['put']>[0]
            options: Parameters<ReturnType<typeof client.hubs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hubs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteHubsHubIdKey() {
  return ['hubs', '/hubs/{hub_id}', 'DELETE'] as const
}

export function useDeleteHubsHubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hubs>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.hubs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hubs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hubs>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hubs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHubsHubIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hubs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hubs>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hubs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.hubs>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hubs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hubs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostHubsHubIdCopyKey() {
  return ['hubs', '/hubs/{hub_id}/copy', 'POST'] as const
}

export function usePostHubsHubIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['copy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hubs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hubs>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[0]
        options: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHubsHubIdCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hubs>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[0]
        options: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[0]
            options: Parameters<ReturnType<typeof client.hubs>['copy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hubs(params).copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHubCollaborationsKey(
  options: Parameters<typeof client.hub_collaborations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hub_collaborations', '/hub_collaborations', keyArgs] as const
}

export function useGetHubCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_collaborations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub_collaborations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hub_collaborations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubCollaborationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hub_collaborations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_collaborations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub_collaborations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hub_collaborations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubCollaborationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hub_collaborations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHubCollaborationsKey() {
  return ['hub_collaborations', '/hub_collaborations', 'POST'] as const
}

export function usePostHubCollaborations<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_collaborations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub_collaborations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hub_collaborations.post>[0]
      options: Parameters<typeof client.hub_collaborations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHubCollaborationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hub_collaborations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hub_collaborations.post>[0]
        options: Parameters<typeof client.hub_collaborations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hub_collaborations.post>[0]
            options: Parameters<typeof client.hub_collaborations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hub_collaborations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHubCollaborationsHubCollaborationIdKey(
  params: Parameters<typeof client.hub_collaborations>[0],
) {
  return ['hub_collaborations', '/hub_collaborations/{hub_collaboration_id}', params] as const
}

export function useGetHubCollaborationsHubCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub_collaborations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hub_collaborations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubCollaborationsHubCollaborationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_collaborations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubCollaborationsHubCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub_collaborations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.hub_collaborations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubCollaborationsHubCollaborationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_collaborations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutHubCollaborationsHubCollaborationIdKey() {
  return ['hub_collaborations', '/hub_collaborations/{hub_collaboration_id}', 'PUT'] as const
}

export function usePutHubCollaborationsHubCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub_collaborations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[0]
        options: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutHubCollaborationsHubCollaborationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[0]
        options: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[0]
            options: Parameters<ReturnType<typeof client.hub_collaborations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hub_collaborations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteHubCollaborationsHubCollaborationIdKey() {
  return ['hub_collaborations', '/hub_collaborations/{hub_collaboration_id}', 'DELETE'] as const
}

export function useDeleteHubCollaborationsHubCollaborationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub_collaborations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHubCollaborationsHubCollaborationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub_collaborations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[0]
        options: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[0]
            options: Parameters<ReturnType<typeof client.hub_collaborations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .hub_collaborations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHubItemsKey(options: Parameters<typeof client.hub_items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hub_items', '/hub_items', keyArgs] as const
}

export function useGetHubItems<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_items.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hub_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubItems<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_items.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hub_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hub_items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHubsHubIdManageItemsKey() {
  return ['hubs', '/hubs/{hub_id}/manage_items', 'POST'] as const
}

export function usePostHubsHubIdManageItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hubs>['manage_items']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hubs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hubs>['manage_items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[0]
        options: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHubsHubIdManageItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hubs>['manage_items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[0]
        options: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[0]
            options: Parameters<ReturnType<typeof client.hubs>['manage_items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hubs(params).manage_items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHubDocumentPagesKey(
  options: Parameters<typeof client.hub_document_pages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hub_document_pages', '/hub_document_pages', keyArgs] as const
}

export function useGetHubDocumentPages<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_pages.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub_document_pages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hub_document_pages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubDocumentPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hub_document_pages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_document_pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubDocumentPages<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_pages.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub_document_pages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hub_document_pages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubDocumentPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hub_document_pages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_document_pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHubDocumentBlocksKey(
  options: Parameters<typeof client.hub_document_blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hub_document_blocks', '/hub_document_blocks', keyArgs] as const
}

export function useGetHubDocumentBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_blocks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub_document_blocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hub_document_blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubDocumentBlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hub_document_blocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_document_blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubDocumentBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.hub_document_blocks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub_document_blocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.hub_document_blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubDocumentBlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hub_document_blocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub_document_blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShieldListsKey() {
  return ['shield_lists', '/shield_lists'] as const
}

export function useGetShieldLists<
  TError = Exclude<Awaited<ReturnType<typeof client.shield_lists.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShieldListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldLists<
  TError = Exclude<Awaited<ReturnType<typeof client.shield_lists.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.shield_lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShieldListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shield_lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShieldListsKey() {
  return ['shield_lists', '/shield_lists', 'POST'] as const
}

export function usePostShieldLists<
  TError = Exclude<Awaited<ReturnType<typeof client.shield_lists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shield_lists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shield_lists.post>[0]
      options: Parameters<typeof client.shield_lists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShieldListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shield_lists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shield_lists.post>[0]
        options: Parameters<typeof client.shield_lists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shield_lists.post>[0]
            options: Parameters<typeof client.shield_lists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shield_lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShieldListsShieldListIdKey(
  params: Parameters<typeof client.shield_lists>[0],
) {
  return ['shield_lists', '/shield_lists/{shield_list_id}', params] as const
}

export function useGetShieldListsShieldListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_lists>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shield_lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldListsShieldListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShieldListsShieldListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_lists>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.shield_lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShieldListsShieldListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shield_lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShieldListsShieldListIdKey() {
  return ['shield_lists', '/shield_lists/{shield_list_id}', 'PUT'] as const
}

export function usePutShieldListsShieldListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_lists>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shield_lists>['put']>[0]
        options: Parameters<ReturnType<typeof client.shield_lists>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutShieldListsShieldListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_lists>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shield_lists>['put']>[0]
        options: Parameters<ReturnType<typeof client.shield_lists>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shield_lists>['put']>[0]
            options: Parameters<ReturnType<typeof client.shield_lists>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shield_lists(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShieldListsShieldListIdKey() {
  return ['shield_lists', '/shield_lists/{shield_list_id}', 'DELETE'] as const
}

export function useDeleteShieldListsShieldListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shield_lists>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shield_lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shield_lists>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shield_lists>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShieldListsShieldListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shield_lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shield_lists>['delete']>[0]
        options: Parameters<ReturnType<typeof client.shield_lists>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shield_lists>['delete']>[0]
            options: Parameters<ReturnType<typeof client.shield_lists>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shield_lists(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetArchivesKey(options: Parameters<typeof client.archives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archives', '/archives', keyArgs] as const
}

export function useGetArchives<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.archives.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArchivesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.archives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArchives<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.archives.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArchivesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.archives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostArchivesKey() {
  return ['archives', '/archives', 'POST'] as const
}

export function usePostArchives<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.archives.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.archives.post>[0]
      options: Parameters<typeof client.archives.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostArchivesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.archives.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.archives.post>[0]
        options: Parameters<typeof client.archives.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.archives.post>[0]
            options: Parameters<typeof client.archives.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.archives.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutArchivesArchiveIdKey() {
  return ['archives', '/archives/{archive_id}', 'PUT'] as const
}

export function usePutArchivesArchiveId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.archives>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.archives>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.archives>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.archives>['put']>[0]
        options: Parameters<ReturnType<typeof client.archives>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutArchivesArchiveIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.archives>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.archives>['put']>[0]
        options: Parameters<ReturnType<typeof client.archives>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.archives>['put']>[0]
            options: Parameters<ReturnType<typeof client.archives>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.archives(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteArchivesArchiveIdKey() {
  return ['archives', '/archives/{archive_id}', 'DELETE'] as const
}

export function useDeleteArchivesArchiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.archives>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.archives>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.archives>['delete']>[0]
        options: Parameters<ReturnType<typeof client.archives>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteArchivesArchiveIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.archives>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.archives>['delete']>[0]
        options: Parameters<ReturnType<typeof client.archives>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.archives>['delete']>[0]
            options: Parameters<ReturnType<typeof client.archives>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.archives(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExternalUsersSubmitDeleteJobKey() {
  return ['external_users', '/external_users/submit_delete_job', 'POST'] as const
}

export function usePostExternalUsersSubmitDeleteJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.external_users.submit_delete_job.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.external_users.submit_delete_job.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.external_users.submit_delete_job.post>[0]
      options: Parameters<typeof client.external_users.submit_delete_job.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExternalUsersSubmitDeleteJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.external_users.submit_delete_job.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.external_users.submit_delete_job.post>[0]
        options: Parameters<typeof client.external_users.submit_delete_job.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.external_users.submit_delete_job.post>[0]
            options: Parameters<typeof client.external_users.submit_delete_job.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.external_users.submit_delete_job.post(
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
