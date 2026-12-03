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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2InfoTypesQueryKey(options?: Parameters<typeof client.v2.infoTypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/infoTypes', keyArgs] as const
}

export function getV2InfoTypesQueryOptions(
  options?: Parameters<typeof client.v2.infoTypes.get>[0],
) {
  return {
    queryKey: getV2InfoTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.infoTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2InfoTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.infoTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.infoTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.infoTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.infoTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getV2InfoTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.infoTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2InfoTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.infoTypes.get({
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

export function getV2NameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return ['v2', '/v2/{name}', toValue(params)] as const
}

export function getV2NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'DELETE'] as const
}

export function getDeleteV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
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
  const mutationDefaults = getDeleteV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'PATCH'] as const
}

export function getPatchV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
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
  const mutationDefaults = getPatchV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ParentContentDeidentifyMutationKey() {
  return ['v2', '/v2/{parent}/content:deidentify', 'POST'] as const
}

export function getPostV2ParentContentDeidentifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['content:deidentify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['content:deidentify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['content:deidentify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['content:deidentify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentContentDeidentifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2(toValue(params))
        ['content:deidentify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentContentDeidentify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['content:deidentify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['content:deidentify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['content:deidentify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['content:deidentify']['post']>[1]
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
  const mutationDefaults = getPostV2ParentContentDeidentifyMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2ParentContentInspectMutationKey() {
  return ['v2', '/v2/{parent}/content:inspect', 'POST'] as const
}

export function getPostV2ParentContentInspectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['content:inspect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['content:inspect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['content:inspect']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['content:inspect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentContentInspectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2(toValue(params))
        ['content:inspect'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentContentInspect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['content:inspect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['content:inspect']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['content:inspect']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['content:inspect']['post']>[1]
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
  const mutationDefaults = getPostV2ParentContentInspectMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2ParentContentReidentifyMutationKey() {
  return ['v2', '/v2/{parent}/content:reidentify', 'POST'] as const
}

export function getPostV2ParentContentReidentifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['content:reidentify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['content:reidentify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['content:reidentify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['content:reidentify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentContentReidentifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2(toValue(params))
        ['content:reidentify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentContentReidentify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['content:reidentify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['content:reidentify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['content:reidentify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['content:reidentify']['post']>[1]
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
  const mutationDefaults = getPostV2ParentContentReidentifyMutationOptions<TError, TOnMutateResult>(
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

export function getV2ParentDeidentifyTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['deidentifyTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/deidentifyTemplates', toValue(params), keyArgs] as const
}

export function getV2ParentDeidentifyTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['deidentifyTemplates']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ParentDeidentifyTemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2(toValue(params))
        .deidentifyTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ParentDeidentifyTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['deidentifyTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['deidentifyTemplates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['deidentifyTemplates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['deidentifyTemplates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ParentDeidentifyTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['deidentifyTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ParentDeidentifyTemplatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2(toValue(params))
          .deidentifyTemplates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ParentDeidentifyTemplatesMutationKey() {
  return ['v2', '/v2/{parent}/deidentifyTemplates', 'POST'] as const
}

export function getPostV2ParentDeidentifyTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['deidentifyTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['deidentifyTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['deidentifyTemplates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['deidentifyTemplates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentDeidentifyTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2(toValue(params))
        .deidentifyTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentDeidentifyTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['deidentifyTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['deidentifyTemplates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['deidentifyTemplates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['deidentifyTemplates']['post']>[1]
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
  const mutationDefaults = getPostV2ParentDeidentifyTemplatesMutationOptions<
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

export function getV2ParentDlpJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['dlpJobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/dlpJobs', toValue(params), keyArgs] as const
}

export function getV2ParentDlpJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['dlpJobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ParentDlpJobsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2(toValue(params))
        .dlpJobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ParentDlpJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['dlpJobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['dlpJobs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['dlpJobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['dlpJobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ParentDlpJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['dlpJobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ParentDlpJobsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2(toValue(params))
          .dlpJobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ParentDlpJobsMutationKey() {
  return ['v2', '/v2/{parent}/dlpJobs', 'POST'] as const
}

export function getPostV2ParentDlpJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['dlpJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['dlpJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['dlpJobs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['dlpJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentDlpJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(toValue(params)).dlpJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentDlpJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['dlpJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['dlpJobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['dlpJobs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['dlpJobs']['post']>[1]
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
  const mutationDefaults = getPostV2ParentDlpJobsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ParentImageRedactMutationKey() {
  return ['v2', '/v2/{parent}/image:redact', 'POST'] as const
}

export function getPostV2ParentImageRedactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['image:redact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['image:redact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['image:redact']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['image:redact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentImageRedactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(toValue(params))['image:redact'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentImageRedact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['image:redact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['image:redact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['image:redact']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['image:redact']['post']>[1]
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
  const mutationDefaults = getPostV2ParentImageRedactMutationOptions<TError, TOnMutateResult>(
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

export function getV2ParentInfoTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['infoTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/infoTypes', toValue(params), keyArgs] as const
}

export function getV2ParentInfoTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['infoTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ParentInfoTypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2(toValue(params))
        .infoTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ParentInfoTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['infoTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['infoTypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['infoTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['infoTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ParentInfoTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['infoTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ParentInfoTypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2(toValue(params))
          .infoTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ParentInspectTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['inspectTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/inspectTemplates', toValue(params), keyArgs] as const
}

export function getV2ParentInspectTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['inspectTemplates']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ParentInspectTemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2(toValue(params))
        .inspectTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ParentInspectTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inspectTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inspectTemplates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['inspectTemplates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['inspectTemplates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ParentInspectTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['inspectTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ParentInspectTemplatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2(toValue(params))
          .inspectTemplates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ParentInspectTemplatesMutationKey() {
  return ['v2', '/v2/{parent}/inspectTemplates', 'POST'] as const
}

export function getPostV2ParentInspectTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inspectTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['inspectTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['inspectTemplates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['inspectTemplates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentInspectTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(toValue(params)).inspectTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentInspectTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inspectTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['inspectTemplates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['inspectTemplates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['inspectTemplates']['post']>[1]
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
  const mutationDefaults = getPostV2ParentInspectTemplatesMutationOptions<TError, TOnMutateResult>(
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

export function getV2ParentJobTriggersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['jobTriggers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/jobTriggers', toValue(params), keyArgs] as const
}

export function getV2ParentJobTriggersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['jobTriggers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ParentJobTriggersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2(toValue(params))
        .jobTriggers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ParentJobTriggers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['jobTriggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['jobTriggers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['jobTriggers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['jobTriggers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ParentJobTriggersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['jobTriggers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ParentJobTriggersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2(toValue(params))
          .jobTriggers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ParentJobTriggersMutationKey() {
  return ['v2', '/v2/{parent}/jobTriggers', 'POST'] as const
}

export function getPostV2ParentJobTriggersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['jobTriggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['jobTriggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['jobTriggers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['jobTriggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentJobTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(toValue(params)).jobTriggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentJobTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['jobTriggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['jobTriggers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['jobTriggers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['jobTriggers']['post']>[1]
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
  const mutationDefaults = getPostV2ParentJobTriggersMutationOptions<TError, TOnMutateResult>(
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

export function getV2ParentStoredInfoTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['storedInfoTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/storedInfoTypes', toValue(params), keyArgs] as const
}

export function getV2ParentStoredInfoTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['storedInfoTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ParentStoredInfoTypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2(toValue(params))
        .storedInfoTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ParentStoredInfoTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['storedInfoTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['storedInfoTypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['storedInfoTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['storedInfoTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ParentStoredInfoTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['storedInfoTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ParentStoredInfoTypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2(toValue(params))
          .storedInfoTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ParentStoredInfoTypesMutationKey() {
  return ['v2', '/v2/{parent}/storedInfoTypes', 'POST'] as const
}

export function getPostV2ParentStoredInfoTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['storedInfoTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['storedInfoTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['storedInfoTypes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['storedInfoTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentStoredInfoTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(toValue(params)).storedInfoTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentStoredInfoTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['storedInfoTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['storedInfoTypes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2>['storedInfoTypes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['storedInfoTypes']['post']>[1]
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
  const mutationDefaults = getPostV2ParentStoredInfoTypesMutationOptions<TError, TOnMutateResult>(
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
