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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AppsQueryKey(options?: Parameters<typeof client.v1.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps', keyArgs] as const
}

export function getV1AppsQueryOptions(options?: Parameters<typeof client.v1.apps.get>[0]) {
  return {
    queryKey: getV1AppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Apps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.apps.get({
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

export function getPostV1AppsMutationKey() {
  return ['v1', '/v1/apps', 'POST'] as const
}

export function getPostV1AppsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.apps.post>[0]
      options?: Parameters<typeof client.v1.apps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.apps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.apps.post>[0]
            options?: Parameters<typeof client.v1.apps.post>[1]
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
  const mutationDefaults = getPostV1AppsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdCampaignsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/campaigns', toValue(params), keyArgs] as const
}

export function getV1AppsApplicationIdCampaignsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdCampaignsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .campaigns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdCampaignsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .campaigns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AppsApplicationIdCampaignsMutationKey() {
  return ['v1', '/v1/apps/{application-id}/campaigns', 'POST'] as const
}

export function getPostV1AppsApplicationIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdCampaignsMutationOptions<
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

export function getV1TemplatesTemplateNameEmailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['email']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/email', toValue(params), keyArgs] as const
}

export function getV1TemplatesTemplateNameEmailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['email']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TemplatesTemplateNameEmailQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .templates(toValue(params))
        .email.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TemplatesTemplateNameEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TemplatesTemplateNameEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.templates>['email']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TemplatesTemplateNameEmailQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .templates(toValue(params))
          .email.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1TemplatesTemplateNameEmailMutationKey() {
  return ['v1', '/v1/templates/{template-name}/email', 'PUT'] as const
}

export function getPutV1TemplatesTemplateNameEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TemplatesTemplateNameEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).email.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TemplatesTemplateNameEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[1]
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
  const mutationDefaults = getPutV1TemplatesTemplateNameEmailMutationOptions<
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

export function getPostV1TemplatesTemplateNameEmailMutationKey() {
  return ['v1', '/v1/templates/{template-name}/email', 'POST'] as const
}

export function getPostV1TemplatesTemplateNameEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesTemplateNameEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TemplatesTemplateNameEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[1]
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
  const mutationDefaults = getPostV1TemplatesTemplateNameEmailMutationOptions<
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

export function getDeleteV1TemplatesTemplateNameEmailMutationKey() {
  return ['v1', '/v1/templates/{template-name}/email', 'DELETE'] as const
}

export function getDeleteV1TemplatesTemplateNameEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TemplatesTemplateNameEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).email.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TemplatesTemplateNameEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[1]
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
  const mutationDefaults = getDeleteV1TemplatesTemplateNameEmailMutationOptions<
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

export function getV1AppsApplicationIdJobsExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/jobs/export', toValue(params), keyArgs] as const
}

export function getV1AppsApplicationIdJobsExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdJobsExportQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .jobs.export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdJobsExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdJobsExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdJobsExportQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .jobs.export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AppsApplicationIdJobsExportMutationKey() {
  return ['v1', '/v1/apps/{application-id}/jobs/export', 'POST'] as const
}

export function getPostV1AppsApplicationIdJobsExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdJobsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).jobs.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdJobsExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdJobsExportMutationOptions<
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

export function getV1AppsApplicationIdJobsImportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/jobs/import', toValue(params), keyArgs] as const
}

export function getV1AppsApplicationIdJobsImportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdJobsImportQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .jobs.import.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdJobsImport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdJobsImportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdJobsImportQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .jobs.import.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AppsApplicationIdJobsImportMutationKey() {
  return ['v1', '/v1/apps/{application-id}/jobs/import', 'POST'] as const
}

export function getPostV1AppsApplicationIdJobsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdJobsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).jobs.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdJobsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdJobsImportMutationOptions<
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

export function getV1TemplatesTemplateNameInappQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/inapp', toValue(params), keyArgs] as const
}

export function getV1TemplatesTemplateNameInappQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TemplatesTemplateNameInappQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .templates(toValue(params))
        .inapp.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TemplatesTemplateNameInapp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TemplatesTemplateNameInappQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TemplatesTemplateNameInappQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .templates(toValue(params))
          .inapp.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1TemplatesTemplateNameInappMutationKey() {
  return ['v1', '/v1/templates/{template-name}/inapp', 'PUT'] as const
}

export function getPutV1TemplatesTemplateNameInappMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TemplatesTemplateNameInappMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).inapp.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TemplatesTemplateNameInapp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[1]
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
  const mutationDefaults = getPutV1TemplatesTemplateNameInappMutationOptions<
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

export function getPostV1TemplatesTemplateNameInappMutationKey() {
  return ['v1', '/v1/templates/{template-name}/inapp', 'POST'] as const
}

export function getPostV1TemplatesTemplateNameInappMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesTemplateNameInappMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).inapp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TemplatesTemplateNameInapp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[1]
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
  const mutationDefaults = getPostV1TemplatesTemplateNameInappMutationOptions<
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

export function getDeleteV1TemplatesTemplateNameInappMutationKey() {
  return ['v1', '/v1/templates/{template-name}/inapp', 'DELETE'] as const
}

export function getDeleteV1TemplatesTemplateNameInappMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TemplatesTemplateNameInappMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).inapp.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TemplatesTemplateNameInapp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[1]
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
  const mutationDefaults = getDeleteV1TemplatesTemplateNameInappMutationOptions<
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

export function getV1AppsApplicationIdJourneysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/journeys', toValue(params), keyArgs] as const
}

export function getV1AppsApplicationIdJourneysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdJourneysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .journeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdJourneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdJourneysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdJourneysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .journeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AppsApplicationIdJourneysMutationKey() {
  return ['v1', '/v1/apps/{application-id}/journeys', 'POST'] as const
}

export function getPostV1AppsApplicationIdJourneysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdJourneysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).journeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdJourneys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdJourneysMutationOptions<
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

export function getV1TemplatesTemplateNamePushQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['push']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/push', toValue(params), keyArgs] as const
}

export function getV1TemplatesTemplateNamePushQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['push']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TemplatesTemplateNamePushQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .templates(toValue(params))
        .push.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TemplatesTemplateNamePush<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TemplatesTemplateNamePushQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.templates>['push']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TemplatesTemplateNamePushQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .templates(toValue(params))
          .push.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1TemplatesTemplateNamePushMutationKey() {
  return ['v1', '/v1/templates/{template-name}/push', 'PUT'] as const
}

export function getPutV1TemplatesTemplateNamePushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TemplatesTemplateNamePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).push.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TemplatesTemplateNamePush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[1]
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
  const mutationDefaults = getPutV1TemplatesTemplateNamePushMutationOptions<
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

export function getPostV1TemplatesTemplateNamePushMutationKey() {
  return ['v1', '/v1/templates/{template-name}/push', 'POST'] as const
}

export function getPostV1TemplatesTemplateNamePushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesTemplateNamePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TemplatesTemplateNamePush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[1]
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
  const mutationDefaults = getPostV1TemplatesTemplateNamePushMutationOptions<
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

export function getDeleteV1TemplatesTemplateNamePushMutationKey() {
  return ['v1', '/v1/templates/{template-name}/push', 'DELETE'] as const
}

export function getDeleteV1TemplatesTemplateNamePushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TemplatesTemplateNamePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).push.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TemplatesTemplateNamePush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[1]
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
  const mutationDefaults = getDeleteV1TemplatesTemplateNamePushMutationOptions<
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

export function getV1RecommendersQueryKey(
  options?: Parameters<typeof client.v1.recommenders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/recommenders', keyArgs] as const
}

export function getV1RecommendersQueryOptions(
  options?: Parameters<typeof client.v1.recommenders.get>[0],
) {
  return {
    queryKey: getV1RecommendersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.recommenders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Recommenders<
  TData = Extract<Awaited<ReturnType<typeof client.v1.recommenders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.recommenders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.recommenders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.recommenders.get>>, { error: null }>['data'],
          ReturnType<typeof getV1RecommendersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.recommenders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1RecommendersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.recommenders.get({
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

export function getPostV1RecommendersMutationKey() {
  return ['v1', '/v1/recommenders', 'POST'] as const
}

export function getPostV1RecommendersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.recommenders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.recommenders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.recommenders.post>[0]
      options?: Parameters<typeof client.v1.recommenders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RecommendersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.recommenders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Recommenders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.recommenders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.recommenders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.recommenders.post>[0]
            options?: Parameters<typeof client.v1.recommenders.post>[1]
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
  const mutationDefaults = getPostV1RecommendersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdSegmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/segments', toValue(params), keyArgs] as const
}

export function getV1AppsApplicationIdSegmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdSegmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdSegmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .segments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AppsApplicationIdSegmentsMutationKey() {
  return ['v1', '/v1/apps/{application-id}/segments', 'POST'] as const
}

export function getPostV1AppsApplicationIdSegmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdSegmentsMutationOptions<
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

export function getV1TemplatesTemplateNameSmsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/sms', toValue(params), keyArgs] as const
}

export function getV1TemplatesTemplateNameSmsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TemplatesTemplateNameSmsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .templates(toValue(params))
        .sms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TemplatesTemplateNameSms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TemplatesTemplateNameSmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TemplatesTemplateNameSmsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .templates(toValue(params))
          .sms.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1TemplatesTemplateNameSmsMutationKey() {
  return ['v1', '/v1/templates/{template-name}/sms', 'PUT'] as const
}

export function getPutV1TemplatesTemplateNameSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TemplatesTemplateNameSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).sms.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TemplatesTemplateNameSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[1]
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
  const mutationDefaults = getPutV1TemplatesTemplateNameSmsMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TemplatesTemplateNameSmsMutationKey() {
  return ['v1', '/v1/templates/{template-name}/sms', 'POST'] as const
}

export function getPostV1TemplatesTemplateNameSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesTemplateNameSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TemplatesTemplateNameSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[1]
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
  const mutationDefaults = getPostV1TemplatesTemplateNameSmsMutationOptions<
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

export function getDeleteV1TemplatesTemplateNameSmsMutationKey() {
  return ['v1', '/v1/templates/{template-name}/sms', 'DELETE'] as const
}

export function getDeleteV1TemplatesTemplateNameSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TemplatesTemplateNameSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).sms.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TemplatesTemplateNameSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[1]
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
  const mutationDefaults = getDeleteV1TemplatesTemplateNameSmsMutationOptions<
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

export function getV1TemplatesTemplateNameVoiceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/voice', toValue(params), keyArgs] as const
}

export function getV1TemplatesTemplateNameVoiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TemplatesTemplateNameVoiceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .templates(toValue(params))
        .voice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TemplatesTemplateNameVoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TemplatesTemplateNameVoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TemplatesTemplateNameVoiceQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .templates(toValue(params))
          .voice.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1TemplatesTemplateNameVoiceMutationKey() {
  return ['v1', '/v1/templates/{template-name}/voice', 'PUT'] as const
}

export function getPutV1TemplatesTemplateNameVoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TemplatesTemplateNameVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).voice.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TemplatesTemplateNameVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[1]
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
  const mutationDefaults = getPutV1TemplatesTemplateNameVoiceMutationOptions<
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

export function getPostV1TemplatesTemplateNameVoiceMutationKey() {
  return ['v1', '/v1/templates/{template-name}/voice', 'POST'] as const
}

export function getPostV1TemplatesTemplateNameVoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesTemplateNameVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).voice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TemplatesTemplateNameVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[1]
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
  const mutationDefaults = getPostV1TemplatesTemplateNameVoiceMutationOptions<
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

export function getDeleteV1TemplatesTemplateNameVoiceMutationKey() {
  return ['v1', '/v1/templates/{template-name}/voice', 'DELETE'] as const
}

export function getDeleteV1TemplatesTemplateNameVoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TemplatesTemplateNameVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).voice.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TemplatesTemplateNameVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[1]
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
  const mutationDefaults = getDeleteV1TemplatesTemplateNameVoiceMutationOptions<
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

export function getV1AppsApplicationIdChannelsAdmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/adm', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsAdmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsAdmQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.adm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsAdm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsAdmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsAdmQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.adm.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdChannelsAdmMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/adm', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsAdmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsAdmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).channels.adm.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsAdm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[1]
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsAdmMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsAdmMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/adm', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsAdmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsAdmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.adm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsAdm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsAdmMutationOptions<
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

export function getV1AppsApplicationIdChannelsApnsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/apns', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsApnsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsApnsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsApns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsApnsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsApnsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.apns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdChannelsApnsMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsApnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsApnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).channels.apns.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsApns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[1]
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsApnsMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsApnsMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsApnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsApnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsApns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsApnsMutationOptions<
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

export function getV1AppsApplicationIdChannelsApnsSandboxQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/apns_sandbox', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsApnsSandboxQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsApnsSandboxQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns_sandbox.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsApnsSandbox<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsApnsSandboxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsApnsSandboxQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.apns_sandbox.get({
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

export function getPutV1AppsApplicationIdChannelsApnsSandboxMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_sandbox', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsApnsSandboxMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsApnsSandboxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns_sandbox.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsApnsSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsApnsSandboxMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsApnsSandboxMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_sandbox', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsApnsSandboxMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsApnsSandboxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns_sandbox.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsApnsSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsApnsSandboxMutationOptions<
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

export function getV1AppsApplicationIdChannelsApnsVoipQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsApnsVoipQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsApnsVoipQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns_voip.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsApnsVoip<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsApnsVoipQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsApnsVoipQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.apns_voip.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdChannelsApnsVoipMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsApnsVoipMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsApnsVoipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns_voip.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsApnsVoip<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsApnsVoipMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsApnsVoipMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsApnsVoipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsApnsVoipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns_voip.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsApnsVoip<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsApnsVoipMutationOptions<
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

export function getV1AppsApplicationIdChannelsApnsVoipSandboxQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip_sandbox', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsApnsVoipSandboxQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsApnsVoipSandboxQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns_voip_sandbox.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsApnsVoipSandbox<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsApnsVoipSandboxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsApnsVoipSandboxQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.apns_voip_sandbox.get({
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

export function getPutV1AppsApplicationIdChannelsApnsVoipSandboxMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip_sandbox', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsApnsVoipSandboxMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsApnsVoipSandboxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns_voip_sandbox.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsApnsVoipSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsApnsVoipSandboxMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsApnsVoipSandboxMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip_sandbox', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsApnsVoipSandboxMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsApnsVoipSandboxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.apns_voip_sandbox.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsApnsVoipSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsApnsVoipSandboxMutationOptions<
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

export function getV1AppsApplicationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}', toValue(params)] as const
}

export function getV1AppsApplicationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppsApplicationIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppsApplicationIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppsApplicationIdChannelsBaiduQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/baidu', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsBaiduQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsBaiduQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.baidu.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsBaidu<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsBaiduQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsBaiduQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.baidu.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdChannelsBaiduMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/baidu', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsBaiduMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsBaiduMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.baidu.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsBaidu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[1]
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsBaiduMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsBaiduMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/baidu', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsBaiduMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsBaiduMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.baidu.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsBaidu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsBaiduMutationOptions<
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

export function getV1AppsApplicationIdCampaignsCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/campaigns/{campaign-id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AppsApplicationIdCampaignsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdCampaignsCampaignIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .campaigns(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdCampaignsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdCampaignsCampaignIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .campaigns(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdCampaignsCampaignIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}/campaigns/{campaign-id}', 'PUT'] as const
}

export function getPutV1AppsApplicationIdCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .campaigns(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']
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
  const mutationDefaults = getPutV1AppsApplicationIdCampaignsCampaignIdMutationOptions<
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

export function getDeleteV1AppsApplicationIdCampaignsCampaignIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}/campaigns/{campaign-id}', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .campaigns(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdCampaignsCampaignIdMutationOptions<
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

export function getV1AppsApplicationIdChannelsEmailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/email', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsEmailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsEmailQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.email.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsEmailQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.email.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdChannelsEmailMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/email', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.email.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[1]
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsEmailMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsEmailMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/email', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.email.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['email']['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsEmailMutationOptions<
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

export function getV1AppsApplicationIdEndpointsEndpointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/endpoints/{endpoint-id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AppsApplicationIdEndpointsEndpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdEndpointsEndpointIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .endpoints(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdEndpointsEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdEndpointsEndpointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdEndpointsEndpointIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .endpoints(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdEndpointsEndpointIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}/endpoints/{endpoint-id}', 'PUT'] as const
}

export function getPutV1AppsApplicationIdEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .endpoints(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']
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
  const mutationDefaults = getPutV1AppsApplicationIdEndpointsEndpointIdMutationOptions<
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

export function getDeleteV1AppsApplicationIdEndpointsEndpointIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}/endpoints/{endpoint-id}', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .endpoints(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdEndpointsEndpointIdMutationOptions<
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

export function getV1AppsApplicationIdEventstreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/eventstream', toValue(params)] as const
}

export function getV1AppsApplicationIdEventstreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdEventstreamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .eventstream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdEventstream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdEventstreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdEventstreamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .eventstream.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AppsApplicationIdEventstreamMutationKey() {
  return ['v1', '/v1/apps/{application-id}/eventstream', 'POST'] as const
}

export function getPostV1AppsApplicationIdEventstreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdEventstreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).eventstream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdEventstream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdEventstreamMutationOptions<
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

export function getDeleteV1AppsApplicationIdEventstreamMutationKey() {
  return ['v1', '/v1/apps/{application-id}/eventstream', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdEventstreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdEventstreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .eventstream.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdEventstream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppsApplicationIdEventstreamMutationOptions<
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

export function getV1AppsApplicationIdChannelsGcmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/gcm', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsGcmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsGcmQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.gcm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsGcm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsGcmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsGcmQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.gcm.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdChannelsGcmMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/gcm', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsGcmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsGcmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).channels.gcm.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsGcm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[1]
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsGcmMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsGcmMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/gcm', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsGcmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsGcmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.gcm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsGcm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsGcmMutationOptions<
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

export function getV1AppsApplicationIdJourneysJourneyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/journeys/{journey-id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AppsApplicationIdJourneysJourneyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdJourneysJourneyIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .journeys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdJourneysJourneyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdJourneysJourneyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdJourneysJourneyIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .journeys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdJourneysJourneyIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}/journeys/{journey-id}', 'PUT'] as const
}

export function getPutV1AppsApplicationIdJourneysJourneyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdJourneysJourneyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .journeys(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdJourneysJourneyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']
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
  const mutationDefaults = getPutV1AppsApplicationIdJourneysJourneyIdMutationOptions<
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

export function getDeleteV1AppsApplicationIdJourneysJourneyIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}/journeys/{journey-id}', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdJourneysJourneyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdJourneysJourneyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .journeys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdJourneysJourneyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdJourneysJourneyIdMutationOptions<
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

export function getV1RecommendersRecommenderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.recommenders>[0]>,
) {
  return ['v1', '/v1/recommenders/{recommender-id}', toValue(params)] as const
}

export function getV1RecommendersRecommenderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.recommenders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.recommenders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1RecommendersRecommenderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .recommenders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1RecommendersRecommenderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.recommenders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1RecommendersRecommenderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.recommenders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RecommendersRecommenderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .recommenders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1RecommendersRecommenderIdMutationKey() {
  return ['v1', '/v1/recommenders/{recommender-id}', 'PUT'] as const
}

export function getPutV1RecommendersRecommenderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.recommenders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RecommendersRecommenderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.recommenders(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1RecommendersRecommenderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.recommenders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[1]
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
  const mutationDefaults = getPutV1RecommendersRecommenderIdMutationOptions<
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

export function getDeleteV1RecommendersRecommenderIdMutationKey() {
  return ['v1', '/v1/recommenders/{recommender-id}', 'DELETE'] as const
}

export function getDeleteV1RecommendersRecommenderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.recommenders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RecommendersRecommenderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.recommenders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RecommendersRecommenderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.recommenders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[1]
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
  const mutationDefaults = getDeleteV1RecommendersRecommenderIdMutationOptions<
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

export function getV1AppsApplicationIdSegmentsSegmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/segments/{segment-id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AppsApplicationIdSegmentsSegmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdSegmentsSegmentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .segments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdSegmentsSegmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdSegmentsSegmentIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .segments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdSegmentsSegmentIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}/segments/{segment-id}', 'PUT'] as const
}

export function getPutV1AppsApplicationIdSegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdSegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .segments(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']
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
  const mutationDefaults = getPutV1AppsApplicationIdSegmentsSegmentIdMutationOptions<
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

export function getDeleteV1AppsApplicationIdSegmentsSegmentIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}/segments/{segment-id}', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdSegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdSegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .segments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdSegmentsSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdSegmentsSegmentIdMutationOptions<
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

export function getV1AppsApplicationIdChannelsSmsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/sms', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsSmsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsSmsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.sms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsSms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsSmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsSmsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.sms.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdChannelsSmsMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/sms', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).channels.sms.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[1]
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsSmsMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsSmsMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/sms', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.sms.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsSmsMutationOptions<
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

export function getV1AppsApplicationIdUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['users']>[0]>,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/users/{user-id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AppsApplicationIdUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdUsersUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdUsersUserIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppsApplicationIdUsersUserIdMutationKey() {
  return ['v1', '/v1/apps/{application-id}/users/{user-id}', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdUsersUserIdMutationOptions<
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

export function getV1AppsApplicationIdChannelsVoiceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels/voice', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsVoiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsVoiceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.voice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannelsVoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsVoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsVoiceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.voice.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdChannelsVoiceMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/voice', 'PUT'] as const
}

export function getPutV1AppsApplicationIdChannelsVoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdChannelsVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.voice.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdChannelsVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[1]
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
  const mutationDefaults = getPutV1AppsApplicationIdChannelsVoiceMutationOptions<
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

export function getDeleteV1AppsApplicationIdChannelsVoiceMutationKey() {
  return ['v1', '/v1/apps/{application-id}/channels/voice', 'DELETE'] as const
}

export function getDeleteV1AppsApplicationIdChannelsVoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsApplicationIdChannelsVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.voice.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsApplicationIdChannelsVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['voice']['delete']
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
  const mutationDefaults = getDeleteV1AppsApplicationIdChannelsVoiceMutationOptions<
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

export function getV1AppsApplicationIdKpisDaterangeKpiNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['kpis']['daterange']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/kpis/daterange/{kpi-name}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdKpisDaterangeKpiNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['kpis']['daterange']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdKpisDaterangeKpiNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .kpis.daterange(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdKpisDaterangeKpiName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['kpis']['daterange']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdKpisDaterangeKpiNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdKpisDaterangeKpiNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .kpis.daterange(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/settings', toValue(params)] as const
}

export function getV1AppsApplicationIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AppsApplicationIdSettingsMutationKey() {
  return ['v1', '/v1/apps/{application-id}/settings', 'PUT'] as const
}

export function getPutV1AppsApplicationIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[1]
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
  const mutationDefaults = getPutV1AppsApplicationIdSettingsMutationOptions<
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

export function getV1AppsApplicationIdCampaignsCampaignIdActivitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/campaigns/{campaign-id}/activities',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdCampaignsCampaignIdActivitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdCampaignsCampaignIdActivitiesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .campaigns(toValue(params2))
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdCampaignsCampaignIdActivities<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdCampaignsCampaignIdActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdCampaignsCampaignIdActivitiesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .campaigns(toValue(params2))
          .activities.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/campaigns/{campaign-id}/kpis/daterange/{kpi-name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .campaigns(toValue(params2))
        .kpis.daterange(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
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
                  ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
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
        getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .campaigns(toValue(params2))
          .kpis.daterange(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>[0]
  >,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/campaigns/{campaign-id}/versions/{version}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .campaigns(toValue(params2))
        .versions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdCampaignsCampaignIdVersionsVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']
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
                  ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .campaigns(toValue(params2))
          .versions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdCampaignsCampaignIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/campaigns/{campaign-id}/versions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdCampaignsCampaignIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdCampaignsCampaignIdVersionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .campaigns(toValue(params2))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdCampaignsCampaignIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdCampaignsCampaignIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdCampaignsCampaignIdVersionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .campaigns(toValue(params2))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdChannelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{application-id}/channels', toValue(params)] as const
}

export function getV1AppsApplicationIdChannelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdChannelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdChannelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .channels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdJobsExportJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']>[0]>,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/jobs/export/{job-id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AppsApplicationIdJobsExportJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdJobsExportJobIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .jobs.export(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdJobsExportJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdJobsExportJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdJobsExportJobIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .jobs.export(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdJobsImportJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']>[0]>,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/jobs/import/{job-id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AppsApplicationIdJobsImportJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdJobsImportJobIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .jobs.import(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdJobsImportJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdJobsImportJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdJobsImportJobIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .jobs.import(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdEndpointsEndpointIdInappmessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/endpoints/{endpoint-id}/inappmessages',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AppsApplicationIdEndpointsEndpointIdInappmessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdEndpointsEndpointIdInappmessagesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .endpoints(toValue(params2))
        .inappmessages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdEndpointsEndpointIdInappmessages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdEndpointsEndpointIdInappmessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdEndpointsEndpointIdInappmessagesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .endpoints(toValue(params2))
          .inappmessages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/journeys/{journey-id}/kpis/daterange/{kpi-name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .journeys(toValue(params2))
        .kpis.daterange(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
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
                  ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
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
        getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .journeys(toValue(params2))
          .kpis.daterange(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
    >['execution-metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/journeys/{journey-id}/activities/{journey-activity-id}/execution-metrics',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
    >['execution-metrics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .journeys(toValue(params2))
        .activities(toValue(params3))
        ['execution-metrics'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
        >['execution-metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
        >['execution-metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
                >['execution-metrics']['get']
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
                  ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
                >['execution-metrics']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
      >['execution-metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .journeys(toValue(params2))
          .activities(toValue(params3))
          ['execution-metrics'].get({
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

export function getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/journeys/{journey-id}/execution-metrics',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .journeys(toValue(params2))
        ['execution-metrics'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdJourneysJourneyIdExecutionMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.apps>['journeys']
                >['execution-metrics']['get']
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
                  ReturnType<typeof client.v1.apps>['journeys']
                >['execution-metrics']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .journeys(toValue(params2))
          ['execution-metrics'].get({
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

export function getV1AppsApplicationIdSegmentsSegmentIdJobsExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/segments/{segment-id}/jobs/export',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdSegmentsSegmentIdJobsExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdSegmentsSegmentIdJobsExportQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .segments(toValue(params2))
        .jobs.export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdSegmentsSegmentIdJobsExport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdSegmentsSegmentIdJobsExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdSegmentsSegmentIdJobsExportQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .segments(toValue(params2))
          .jobs.export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdSegmentsSegmentIdJobsImportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/segments/{segment-id}/jobs/import',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdSegmentsSegmentIdJobsImportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdSegmentsSegmentIdJobsImportQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .segments(toValue(params2))
        .jobs.import.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdSegmentsSegmentIdJobsImport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdSegmentsSegmentIdJobsImportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdSegmentsSegmentIdJobsImportQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .segments(toValue(params2))
          .jobs.import.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>[0]
  >,
) {
  return [
    'v1',
    '/v1/apps/{application-id}/segments/{segment-id}/versions/{version}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .segments(toValue(params2))
        .versions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdSegmentsSegmentIdVersionsVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']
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
                  ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .segments(toValue(params2))
          .versions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdSegmentsSegmentIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/segments/{segment-id}/versions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1AppsApplicationIdSegmentsSegmentIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppsApplicationIdSegmentsSegmentIdVersionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .segments(toValue(params2))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdSegmentsSegmentIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['segments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdSegmentsSegmentIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppsApplicationIdSegmentsSegmentIdVersionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .segments(toValue(params2))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
) {
  return ['v1', '/v1/tags/{resource-arn}', toValue(params)] as const
}

export function getV1TagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TagsResourceArnMutationKey() {
  return ['v1', '/v1/tags/{resource-arn}', 'POST'] as const
}

export function getPostV1TagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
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
  const mutationDefaults = getPostV1TagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TemplatesTemplateNameTemplateTypeVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.templates>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/templates/{template-name}/{template-type}/versions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1TemplatesTemplateNameTemplateTypeVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.templates>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1TemplatesTemplateNameTemplateTypeVersionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .templates(toValue(params))(toValue(params2))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TemplatesTemplateNameTemplateTypeVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.templates>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TemplatesTemplateNameTemplateTypeVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TemplatesTemplateNameTemplateTypeVersionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .templates(toValue(params))(toValue(params2))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TemplatesQueryKey(options?: Parameters<typeof client.v1.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates', keyArgs] as const
}

export function getV1TemplatesQueryOptions(
  options?: Parameters<typeof client.v1.templates.get>[0],
) {
  return {
    queryKey: getV1TemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Templates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.templates.get({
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

export function getPostV1PhoneNumberValidateMutationKey() {
  return ['v1', '/v1/phone/number/validate', 'POST'] as const
}

export function getPostV1PhoneNumberValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.phone.number.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.phone.number.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.phone.number.validate.post>[0]
      options?: Parameters<typeof client.v1.phone.number.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PhoneNumberValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.phone.number.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PhoneNumberValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.phone.number.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.phone.number.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.phone.number.validate.post>[0]
            options?: Parameters<typeof client.v1.phone.number.validate.post>[1]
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
  const mutationDefaults = getPostV1PhoneNumberValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AppsApplicationIdEventsMutationKey() {
  return ['v1', '/v1/apps/{application-id}/events', 'POST'] as const
}

export function getPostV1AppsApplicationIdEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['events']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdEventsMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1AppsApplicationIdAttributesAttributeTypeMutationKey() {
  return ['v1', '/v1/apps/{application-id}/attributes/{attribute-type}', 'PUT'] as const
}

export function getPutV1AppsApplicationIdAttributesAttributeTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['attributes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdAttributesAttributeTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .attributes(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdAttributesAttributeType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['attributes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']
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
  const mutationDefaults = getPutV1AppsApplicationIdAttributesAttributeTypeMutationOptions<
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

export function getPostV1AppsApplicationIdMessagesMutationKey() {
  return ['v1', '/v1/apps/{application-id}/messages', 'POST'] as const
}

export function getPostV1AppsApplicationIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdMessagesMutationOptions<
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

export function getPostV1AppsApplicationIdOtpMutationKey() {
  return ['v1', '/v1/apps/{application-id}/otp', 'POST'] as const
}

export function getPostV1AppsApplicationIdOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['otp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['otp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).otp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdOtp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['otp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['otp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdOtpMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1AppsApplicationIdUsersMessagesMutationKey() {
  return ['v1', '/v1/apps/{application-id}/users-messages', 'POST'] as const
}

export function getPostV1AppsApplicationIdUsersMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['users-messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['users-messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdUsersMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        ['users-messages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdUsersMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['users-messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['users-messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdUsersMessagesMutationOptions<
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

export function getPutV1AppsApplicationIdEndpointsMutationKey() {
  return ['v1', '/v1/apps/{application-id}/endpoints', 'PUT'] as const
}

export function getPutV1AppsApplicationIdEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).endpoints.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[1]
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
  const mutationDefaults = getPutV1AppsApplicationIdEndpointsMutationOptions<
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

export function getPutV1AppsApplicationIdJourneysJourneyIdStateMutationKey() {
  return ['v1', '/v1/apps/{application-id}/journeys/{journey-id}/state', 'PUT'] as const
}

export function getPutV1AppsApplicationIdJourneysJourneyIdStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AppsApplicationIdJourneysJourneyIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .journeys(toValue(params2))
        .state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AppsApplicationIdJourneysJourneyIdState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']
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
  const mutationDefaults = getPutV1AppsApplicationIdJourneysJourneyIdStateMutationOptions<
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

export function getPutV1TemplatesTemplateNameTemplateTypeActiveVersionMutationKey() {
  return ['v1', '/v1/templates/{template-name}/{template-type}/active-version', 'PUT'] as const
}

export function getPutV1TemplatesTemplateNameTemplateTypeActiveVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.templates>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TemplatesTemplateNameTemplateTypeActiveVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .templates(toValue(params))(toValue(params2))
        ['active-version'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TemplatesTemplateNameTemplateTypeActiveVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.templates>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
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
  const mutationDefaults = getPutV1TemplatesTemplateNameTemplateTypeActiveVersionMutationOptions<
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

export function getPostV1AppsApplicationIdVerifyOtpMutationKey() {
  return ['v1', '/v1/apps/{application-id}/verify-otp', 'POST'] as const
}

export function getPostV1AppsApplicationIdVerifyOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['verify-otp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['verify-otp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsApplicationIdVerifyOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        ['verify-otp'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsApplicationIdVerifyOtp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['verify-otp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['verify-otp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[1]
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
  const mutationDefaults = getPostV1AppsApplicationIdVerifyOtpMutationOptions<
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
