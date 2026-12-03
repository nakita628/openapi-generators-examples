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

export function getAgentsKey() {
  return ['agents'] as const
}

export function getArizePhoenixVersionKey() {
  return ['arize_phoenix_version'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getHealthzKey() {
  return ['healthz'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getReadyzKey() {
  return ['readyz'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AnnotationConfigsQueryKey(
  options?: Parameters<typeof client.v1.annotation_configs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/annotation_configs', keyArgs] as const
}

export function getV1AnnotationConfigsQueryOptions(
  options?: Parameters<typeof client.v1.annotation_configs.get>[0],
) {
  return {
    queryKey: getV1AnnotationConfigsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.annotation_configs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AnnotationConfigs<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.annotation_configs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.annotation_configs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.annotation_configs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.annotation_configs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AnnotationConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.annotation_configs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AnnotationConfigsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.annotation_configs.get({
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

export function getPostV1AnnotationConfigsMutationKey() {
  return ['v1', '/v1/annotation_configs', 'POST'] as const
}

export function getPostV1AnnotationConfigsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.annotation_configs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.annotation_configs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.annotation_configs.post>[0]
      options?: Parameters<typeof client.v1.annotation_configs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AnnotationConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.annotation_configs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AnnotationConfigs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.annotation_configs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.annotation_configs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.annotation_configs.post>[0]
            options?: Parameters<typeof client.v1.annotation_configs.post>[1]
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
  const mutationDefaults = getPostV1AnnotationConfigsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AnnotationConfigsConfigIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.annotation_configs>[0]>,
) {
  return ['v1', '/v1/annotation_configs/{config_identifier}', toValue(params)] as const
}

export function getV1AnnotationConfigsConfigIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.annotation_configs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AnnotationConfigsConfigIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .annotation_configs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AnnotationConfigsConfigIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.annotation_configs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AnnotationConfigsConfigIdentifierQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AnnotationConfigsConfigIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .annotation_configs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AnnotationConfigsConfigIdMutationKey() {
  return ['v1', '/v1/annotation_configs/{config_id}', 'PUT'] as const
}

export function getPutV1AnnotationConfigsConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.annotation_configs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AnnotationConfigsConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.annotation_configs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AnnotationConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.annotation_configs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[1]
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
  const mutationDefaults = getPutV1AnnotationConfigsConfigIdMutationOptions<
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

export function getDeleteV1AnnotationConfigsConfigIdMutationKey() {
  return ['v1', '/v1/annotation_configs/{config_id}', 'DELETE'] as const
}

export function getDeleteV1AnnotationConfigsConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.annotation_configs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AnnotationConfigsConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .annotation_configs(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AnnotationConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.annotation_configs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AnnotationConfigsConfigIdMutationOptions<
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

export function getV1ProjectsProjectIdentifierAnnotationConfigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project_identifier}/annotation_configs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectIdentifierAnnotationConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectIdentifierAnnotationConfigsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .annotation_configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdentifierAnnotationConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdentifierAnnotationConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdentifierAnnotationConfigsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .annotation_configs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProjectsProjectIdentifierAnnotationConfigsMutationKey() {
  return ['v1', '/v1/projects/{project_identifier}/annotation_configs', 'PUT'] as const
}

export function getPutV1ProjectsProjectIdentifierAnnotationConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsProjectIdentifierAnnotationConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .annotation_configs.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsProjectIdentifierAnnotationConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['annotation_configs']['put']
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
  const mutationDefaults = getPutV1ProjectsProjectIdentifierAnnotationConfigsMutationOptions<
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

export function getPutV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierMutationKey() {
  return [
    'v1',
    '/v1/projects/{project_identifier}/annotation_configs/{config_identifier}',
    'PUT',
  ] as const
}

export function getPutV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .annotation_configs(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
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
    getPutV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierMutationOptions<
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

export function getDeleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierMutationKey() {
  return [
    'v1',
    '/v1/projects/{project_identifier}/annotation_configs/{config_identifier}',
    'DELETE',
  ] as const
}

export function getDeleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .annotation_configs(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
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
    getDeleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierMutationOptions<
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

export function getV1ProjectsProjectIdentifierSpanAnnotationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project_identifier}/span_annotations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectIdentifierSpanAnnotationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectIdentifierSpanAnnotationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .span_annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdentifierSpanAnnotations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdentifierSpanAnnotationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdentifierSpanAnnotationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .span_annotations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectIdentifierSpanAnnotationsMutationKey() {
  return ['v1', '/v1/projects/{project_identifier}/span_annotations', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdentifierSpanAnnotationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdentifierSpanAnnotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .span_annotations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdentifierSpanAnnotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.projects>['span_annotations']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['span_annotations']['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdentifierSpanAnnotationsMutationOptions<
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

export function getV1ProjectsProjectIdentifierTraceAnnotationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project_identifier}/trace_annotations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectIdentifierTraceAnnotationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectIdentifierTraceAnnotationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .trace_annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdentifierTraceAnnotations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdentifierTraceAnnotationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdentifierTraceAnnotationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .trace_annotations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectIdentifierTraceAnnotationsMutationKey() {
  return ['v1', '/v1/projects/{project_identifier}/trace_annotations', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdentifierTraceAnnotationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdentifierTraceAnnotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .trace_annotations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdentifierTraceAnnotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.projects>['trace_annotations']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['trace_annotations']['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdentifierTraceAnnotationsMutationOptions<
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

export function getV1ProjectsProjectIdentifierSessionAnnotationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['session_annotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project_identifier}/session_annotations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectIdentifierSessionAnnotationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['session_annotations']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectIdentifierSessionAnnotationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .session_annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdentifierSessionAnnotations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdentifierSessionAnnotationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['session_annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdentifierSessionAnnotationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .session_annotations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectIdentifierSessionAnnotationsMutationKey() {
  return ['v1', '/v1/projects/{project_identifier}/session_annotations', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdentifierSessionAnnotationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.projects>['session_annotations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdentifierSessionAnnotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .session_annotations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdentifierSessionAnnotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.projects>['session_annotations']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['session_annotations']['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdentifierSessionAnnotationsMutationOptions<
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

export function getV1DatasetLabelsQueryKey(
  options?: Parameters<typeof client.v1.dataset_labels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/dataset_labels', keyArgs] as const
}

export function getV1DatasetLabelsQueryOptions(
  options?: Parameters<typeof client.v1.dataset_labels.get>[0],
) {
  return {
    queryKey: getV1DatasetLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.dataset_labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetLabels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.dataset_labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset_labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.dataset_labels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.dataset_labels.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.dataset_labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DatasetLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.dataset_labels.get({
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

export function getPostV1DatasetLabelsMutationKey() {
  return ['v1', '/v1/dataset_labels', 'POST'] as const
}

export function getPostV1DatasetLabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset_labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.dataset_labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.dataset_labels.post>[0]
      options?: Parameters<typeof client.v1.dataset_labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatasetLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.dataset_labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DatasetLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset_labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.dataset_labels.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.dataset_labels.post>[0]
            options?: Parameters<typeof client.v1.dataset_labels.post>[1]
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
  const mutationDefaults = getPostV1DatasetLabelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DatasetLabelsLabelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset_labels>[0]>,
) {
  return ['v1', '/v1/dataset_labels/{label_id}', toValue(params)] as const
}

export function getV1DatasetLabelsLabelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset_labels>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetLabelsLabelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .dataset_labels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetLabelsLabelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset_labels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetLabelsLabelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetLabelsLabelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .dataset_labels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1DatasetLabelsLabelIdMutationKey() {
  return ['v1', '/v1/dataset_labels/{label_id}', 'DELETE'] as const
}

export function getDeleteV1DatasetLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset_labels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DatasetLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.dataset_labels(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DatasetLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset_labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[1]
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
  const mutationDefaults = getDeleteV1DatasetLabelsLabelIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1DatasetLabelsLabelIdMutationKey() {
  return ['v1', '/v1/dataset_labels/{label_id}', 'PATCH'] as const
}

export function getPatchV1DatasetLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset_labels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DatasetLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.dataset_labels(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DatasetLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset_labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[1]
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
  const mutationDefaults = getPatchV1DatasetLabelsLabelIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1DatasetsDatasetIdentifierLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
) {
  return ['v1', '/v1/datasets/{dataset_identifier}/labels', toValue(params)] as const
}

export function getV1DatasetsDatasetIdentifierLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsDatasetIdentifierLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsDatasetIdentifierLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsDatasetIdentifierLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsDatasetIdentifierLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1DatasetsDatasetIdentifierLabelsMutationKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/labels', 'PUT'] as const
}

export function getPutV1DatasetsDatasetIdentifierLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DatasetsDatasetIdentifierLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.datasets(toValue(params)).labels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DatasetsDatasetIdentifierLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[1]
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
  const mutationDefaults = getPutV1DatasetsDatasetIdentifierLabelsMutationOptions<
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

export function getPutV1DatasetsDatasetIdentifierLabelsLabelIdMutationKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/labels/{label_id}', 'PUT'] as const
}

export function getPutV1DatasetsDatasetIdentifierLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.datasets>['labels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DatasetsDatasetIdentifierLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .labels(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DatasetsDatasetIdentifierLabelsLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.datasets>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']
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
  const mutationDefaults = getPutV1DatasetsDatasetIdentifierLabelsLabelIdMutationOptions<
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

export function getDeleteV1DatasetsDatasetIdentifierLabelsLabelIdMutationKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/labels/{label_id}', 'DELETE'] as const
}

export function getDeleteV1DatasetsDatasetIdentifierLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.datasets>['labels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DatasetsDatasetIdentifierLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DatasetsDatasetIdentifierLabelsLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.datasets>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']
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
  const mutationDefaults = getDeleteV1DatasetsDatasetIdentifierLabelsLabelIdMutationOptions<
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

export function getV1DatasetsQueryKey(options?: Parameters<typeof client.v1.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets', keyArgs] as const
}

export function getV1DatasetsQueryOptions(options?: Parameters<typeof client.v1.datasets.get>[0]) {
  return {
    queryKey: getV1DatasetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Datasets<
  TData = Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
          ReturnType<typeof getV1DatasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DatasetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.datasets.get({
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

export function getV1DatasetsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
) {
  return ['v1', '/v1/datasets/{id}', toValue(params)] as const
}

export function getV1DatasetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1DatasetsIdMutationKey() {
  return ['v1', '/v1/datasets/{id}', 'DELETE'] as const
}

export function getDeleteV1DatasetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DatasetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.datasets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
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
  const mutationDefaults = getDeleteV1DatasetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DatasetsIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/versions', toValue(params), keyArgs] as const
}

export function getV1DatasetsIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DatasetsUploadMutationKey() {
  return ['v1', '/v1/datasets/upload', 'POST'] as const
}

export function getPostV1DatasetsUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.datasets.upload.post>[0]
      options?: Parameters<typeof client.v1.datasets.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatasetsUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.datasets.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DatasetsUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.datasets.upload.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.datasets.upload.post>[0]
            options?: Parameters<typeof client.v1.datasets.upload.post>[1]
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
  const mutationDefaults = getPostV1DatasetsUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DatasetsIdExamplesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/examples', toValue(params), keyArgs] as const
}

export function getV1DatasetsIdExamplesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsIdExamplesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .examples.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsIdExamples<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsIdExamplesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsIdExamplesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .examples.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1DatasetsIdExamplesMutationKey() {
  return ['v1', '/v1/datasets/{id}/examples', 'DELETE'] as const
}

export function getDeleteV1DatasetsIdExamplesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DatasetsIdExamplesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .examples.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DatasetsIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[1]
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
  const mutationDefaults = getDeleteV1DatasetsIdExamplesMutationOptions<TError, TOnMutateResult>(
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

export function getV1DatasetsDatasetIdentifierSplitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{dataset_identifier}/splits', toValue(params), keyArgs] as const
}

export function getV1DatasetsDatasetIdentifierSplitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsDatasetIdentifierSplitsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .splits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsDatasetIdentifierSplits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsDatasetIdentifierSplitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsDatasetIdentifierSplitsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .splits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DatasetsDatasetIdentifierSplitsMutationKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/splits', 'POST'] as const
}

export function getPostV1DatasetsDatasetIdentifierSplitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatasetsDatasetIdentifierSplitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.datasets(toValue(params)).splits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DatasetsDatasetIdentifierSplits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[1]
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
  const mutationDefaults = getPostV1DatasetsDatasetIdentifierSplitsMutationOptions<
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

export function getDeleteV1DatasetsDatasetIdentifierSplitsSplitIdMutationKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/splits/{split_id}', 'DELETE'] as const
}

export function getDeleteV1DatasetsDatasetIdentifierSplitsSplitIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.datasets>['splits']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DatasetsDatasetIdentifierSplitsSplitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .splits(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DatasetsDatasetIdentifierSplitsSplitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.datasets>['splits']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']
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
  const mutationDefaults = getDeleteV1DatasetsDatasetIdentifierSplitsSplitIdMutationOptions<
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

export function getPatchV1DatasetsDatasetIdentifierSplitsSplitIdMutationKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/splits/{split_id}', 'PATCH'] as const
}

export function getPatchV1DatasetsDatasetIdentifierSplitsSplitIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.datasets>['splits']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DatasetsDatasetIdentifierSplitsSplitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .splits(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DatasetsDatasetIdentifierSplitsSplitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.datasets>['splits']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']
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
  const mutationDefaults = getPatchV1DatasetsDatasetIdentifierSplitsSplitIdMutationOptions<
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

export function getV1DatasetsIdCsvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['csv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/csv', toValue(params), keyArgs] as const
}

export function getV1DatasetsIdCsvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['csv']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsIdCsvQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .csv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsIdCsv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsIdCsvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsIdCsvQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .csv.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DatasetsIdJsonlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/jsonl', toValue(params), keyArgs] as const
}

export function getV1DatasetsIdJsonlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsIdJsonlQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .jsonl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsIdJsonl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsIdJsonlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsIdJsonlQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .jsonl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DatasetsIdJsonlOpenaiFtQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/jsonl/openai_ft', toValue(params), keyArgs] as const
}

export function getV1DatasetsIdJsonlOpenaiFtQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsIdJsonlOpenaiFtQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .jsonl.openai_ft.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsIdJsonlOpenaiFt<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsIdJsonlOpenaiFtQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsIdJsonlOpenaiFtQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .jsonl.openai_ft.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DatasetsIdJsonlOpenaiEvalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/jsonl/openai_evals', toValue(params), keyArgs] as const
}

export function getV1DatasetsIdJsonlOpenaiEvalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsIdJsonlOpenaiEvalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .jsonl.openai_evals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsIdJsonlOpenaiEvals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsIdJsonlOpenaiEvalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsIdJsonlOpenaiEvalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .jsonl.openai_evals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DatasetsDatasetIdExperimentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{dataset_id}/experiments', toValue(params), keyArgs] as const
}

export function getV1DatasetsDatasetIdExperimentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsDatasetIdExperimentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .experiments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsDatasetIdExperiments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsDatasetIdExperimentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsDatasetIdExperimentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .experiments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DatasetsDatasetIdExperimentsMutationKey() {
  return ['v1', '/v1/datasets/{dataset_id}/experiments', 'POST'] as const
}

export function getPostV1DatasetsDatasetIdExperimentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatasetsDatasetIdExperimentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .experiments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DatasetsDatasetIdExperiments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[1]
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
  const mutationDefaults = getPostV1DatasetsDatasetIdExperimentsMutationOptions<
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

export function getV1ExperimentsExperimentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
) {
  return ['v1', '/v1/experiments/{experiment_id}', toValue(params)] as const
}

export function getV1ExperimentsExperimentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.experiments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ExperimentsExperimentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .experiments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExperimentsExperimentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExperimentsExperimentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.experiments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExperimentsExperimentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .experiments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ExperimentsExperimentIdMutationKey() {
  return ['v1', '/v1/experiments/{experiment_id}', 'DELETE'] as const
}

export function getDeleteV1ExperimentsExperimentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ExperimentsExperimentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.experiments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ExperimentsExperimentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ExperimentsExperimentIdMutationOptions<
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

export function getPatchV1ExperimentsExperimentIdMutationKey() {
  return ['v1', '/v1/experiments/{experiment_id}', 'PATCH'] as const
}

export function getPatchV1ExperimentsExperimentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ExperimentsExperimentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.experiments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ExperimentsExperimentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[1]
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
  const mutationDefaults = getPatchV1ExperimentsExperimentIdMutationOptions<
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

export function getV1ExperimentsExperimentIdIncompleteRunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/experiments/{experiment_id}/incomplete-runs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1ExperimentsExperimentIdIncompleteRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ExperimentsExperimentIdIncompleteRunsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .experiments(toValue(params))
        ['incomplete-runs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExperimentsExperimentIdIncompleteRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExperimentsExperimentIdIncompleteRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ExperimentsExperimentIdIncompleteRunsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .experiments(toValue(params))
          ['incomplete-runs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ExperimentsExperimentIdJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
) {
  return ['v1', '/v1/experiments/{experiment_id}/json', toValue(params)] as const
}

export function getV1ExperimentsExperimentIdJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.experiments>['json']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ExperimentsExperimentIdJsonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .experiments(toValue(params))
        .json.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExperimentsExperimentIdJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExperimentsExperimentIdJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.experiments>['json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExperimentsExperimentIdJsonQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .experiments(toValue(params))
          .json.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ExperimentsExperimentIdCsvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
) {
  return ['v1', '/v1/experiments/{experiment_id}/csv', toValue(params)] as const
}

export function getV1ExperimentsExperimentIdCsvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.experiments>['csv']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ExperimentsExperimentIdCsvQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .experiments(toValue(params))
        .csv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExperimentsExperimentIdCsv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExperimentsExperimentIdCsvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.experiments>['csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExperimentsExperimentIdCsvQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .experiments(toValue(params))
          .csv.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ExperimentsExperimentIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
) {
  return ['v1', '/v1/experiments/{experiment_id}/tags', toValue(params)] as const
}

export function getV1ExperimentsExperimentIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.experiments>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ExperimentsExperimentIdTagsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .experiments(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExperimentsExperimentIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExperimentsExperimentIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.experiments>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExperimentsExperimentIdTagsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .experiments(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ExperimentsExperimentIdTagsMutationKey() {
  return ['v1', '/v1/experiments/{experiment_id}/tags', 'POST'] as const
}

export function getPostV1ExperimentsExperimentIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExperimentsExperimentIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.experiments(toValue(params)).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExperimentsExperimentIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[1]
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
  const mutationDefaults = getPostV1ExperimentsExperimentIdTagsMutationOptions<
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

export function getDeleteV1ExperimentsExperimentIdTagsTagIdentifierMutationKey() {
  return ['v1', '/v1/experiments/{experiment_id}/tags/{tag_identifier}', 'DELETE'] as const
}

export function getDeleteV1ExperimentsExperimentIdTagsTagIdentifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.experiments>['tags']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ExperimentsExperimentIdTagsTagIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .experiments(toValue(params))
        .tags(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ExperimentsExperimentIdTagsTagIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.experiments>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']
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
  const mutationDefaults = getDeleteV1ExperimentsExperimentIdTagsTagIdentifierMutationOptions<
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

export function getV1ExperimentsExperimentIdRunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/experiments/{experiment_id}/runs', toValue(params), keyArgs] as const
}

export function getV1ExperimentsExperimentIdRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ExperimentsExperimentIdRunsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .experiments(toValue(params))
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExperimentsExperimentIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExperimentsExperimentIdRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExperimentsExperimentIdRunsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .experiments(toValue(params))
          .runs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ExperimentsExperimentIdRunsMutationKey() {
  return ['v1', '/v1/experiments/{experiment_id}/runs', 'POST'] as const
}

export function getPostV1ExperimentsExperimentIdRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExperimentsExperimentIdRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.experiments(toValue(params)).runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExperimentsExperimentIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[1]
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
  const mutationDefaults = getPostV1ExperimentsExperimentIdRunsMutationOptions<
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

export function getV1ExperimentsExperimentIdIncompleteEvaluationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/experiments/{experiment_id}/incomplete-evaluations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1ExperimentsExperimentIdIncompleteEvaluationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ExperimentsExperimentIdIncompleteEvaluationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .experiments(toValue(params))
        ['incomplete-evaluations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExperimentsExperimentIdIncompleteEvaluations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.experiments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExperimentsExperimentIdIncompleteEvaluationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ExperimentsExperimentIdIncompleteEvaluationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .experiments(toValue(params))
          ['incomplete-evaluations'].get({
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

export function getPostV1ExperimentEvaluationsMutationKey() {
  return ['v1', '/v1/experiment_evaluations', 'POST'] as const
}

export function getPostV1ExperimentEvaluationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.experiment_evaluations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.experiment_evaluations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.experiment_evaluations.post>[0]
      options?: Parameters<typeof client.v1.experiment_evaluations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExperimentEvaluationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.experiment_evaluations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExperimentEvaluations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.experiment_evaluations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.experiment_evaluations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.experiment_evaluations.post>[0]
            options?: Parameters<typeof client.v1.experiment_evaluations.post>[1]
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
  const mutationDefaults = getPostV1ExperimentEvaluationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdentifierTracesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['traces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/traces', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdentifierTracesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['traces']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdentifierTracesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .traces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdentifierTraces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdentifierTracesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['traces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdentifierTracesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .traces.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectIdentifierTracesMutationKey() {
  return ['v1', '/v1/projects/{project_identifier}/traces', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdentifierTracesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdentifierTracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).traces.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdentifierTraces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[1]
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdentifierTracesMutationOptions<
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

export function getPostV1TraceAnnotationsMutationKey() {
  return ['v1', '/v1/trace_annotations', 'POST'] as const
}

export function getPostV1TraceAnnotationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.trace_annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.trace_annotations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.trace_annotations.post>[0]
      options?: Parameters<typeof client.v1.trace_annotations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TraceAnnotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trace_annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TraceAnnotations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.trace_annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.trace_annotations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.trace_annotations.post>[0]
            options?: Parameters<typeof client.v1.trace_annotations.post>[1]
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
  const mutationDefaults = getPostV1TraceAnnotationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TraceNotesMutationKey() {
  return ['v1', '/v1/trace_notes', 'POST'] as const
}

export function getPostV1TraceNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.trace_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.trace_notes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.trace_notes.post>[0]
      options?: Parameters<typeof client.v1.trace_notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TraceNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trace_notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TraceNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.trace_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.trace_notes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.trace_notes.post>[0]
            options?: Parameters<typeof client.v1.trace_notes.post>[1]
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
  const mutationDefaults = getPostV1TraceNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TracesTransferMutationKey() {
  return ['v1', '/v1/traces/transfer', 'POST'] as const
}

export function getPostV1TracesTransferMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.traces.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.traces.transfer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.traces.transfer.post>[0]
      options?: Parameters<typeof client.v1.traces.transfer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TracesTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.traces.transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TracesTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.traces.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.traces.transfer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.traces.transfer.post>[0]
            options?: Parameters<typeof client.v1.traces.transfer.post>[1]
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
  const mutationDefaults = getPostV1TracesTransferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TracesTraceIdentifierMutationKey() {
  return ['v1', '/v1/traces/{trace_identifier}', 'DELETE'] as const
}

export function getDeleteV1TracesTraceIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.traces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.traces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.traces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TracesTraceIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.traces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TracesTraceIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.traces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.traces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.traces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[1]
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
  const mutationDefaults = getDeleteV1TracesTraceIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getV1ProjectsProjectIdentifierSpansOtlpv1QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/spans/otlpv1', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdentifierSpansOtlpv1QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdentifierSpansOtlpv1QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .spans.otlpv1.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdentifierSpansOtlpv1<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdentifierSpansOtlpv1QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdentifierSpansOtlpv1QueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .spans.otlpv1.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdentifierSpansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/spans', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdentifierSpansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdentifierSpansQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .spans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdentifierSpans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdentifierSpansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdentifierSpansQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .spans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectIdentifierSpansMutationKey() {
  return ['v1', '/v1/projects/{project_identifier}/spans', 'POST'] as const
}

export function getPostV1ProjectsProjectIdentifierSpansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdentifierSpansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).spans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdentifierSpans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[1]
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
  const mutationDefaults = getPostV1ProjectsProjectIdentifierSpansMutationOptions<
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

export function getPostV1SpanAnnotationsMutationKey() {
  return ['v1', '/v1/span_annotations', 'POST'] as const
}

export function getPostV1SpanAnnotationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.span_annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.span_annotations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.span_annotations.post>[0]
      options?: Parameters<typeof client.v1.span_annotations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SpanAnnotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.span_annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SpanAnnotations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.span_annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.span_annotations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.span_annotations.post>[0]
            options?: Parameters<typeof client.v1.span_annotations.post>[1]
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
  const mutationDefaults = getPostV1SpanAnnotationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SpanNotesMutationKey() {
  return ['v1', '/v1/span_notes', 'POST'] as const
}

export function getPostV1SpanNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.span_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.span_notes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.span_notes.post>[0]
      options?: Parameters<typeof client.v1.span_notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SpanNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.span_notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SpanNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.span_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.span_notes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.span_notes.post>[0]
            options?: Parameters<typeof client.v1.span_notes.post>[1]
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
  const mutationDefaults = getPostV1SpanNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SpansSpanIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.spans>[0]>,
) {
  return ['v1', '/v1/spans/{span_identifier}', toValue(params)] as const
}

export function getV1SpansSpanIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.spans>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.spans>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SpansSpanIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .spans(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SpansSpanIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.spans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SpansSpanIdentifierQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.spans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SpansSpanIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .spans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1SpansSpanIdentifierMutationKey() {
  return ['v1', '/v1/spans/{span_identifier}', 'DELETE'] as const
}

export function getDeleteV1SpansSpanIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.spans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.spans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.spans>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SpansSpanIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.spans(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SpansSpanIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.spans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.spans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.spans>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[1]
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
  const mutationDefaults = getDeleteV1SpansSpanIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getV1PromptsQueryKey(options?: Parameters<typeof client.v1.prompts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/prompts', keyArgs] as const
}

export function getV1PromptsQueryOptions(options?: Parameters<typeof client.v1.prompts.get>[0]) {
  return {
    queryKey: getV1PromptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.prompts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Prompts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.prompts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.prompts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.prompts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.prompts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1PromptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.prompts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PromptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.prompts.get({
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

export function getPostV1PromptsMutationKey() {
  return ['v1', '/v1/prompts', 'POST'] as const
}

export function getPostV1PromptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.prompts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.prompts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.prompts.post>[0]
      options?: Parameters<typeof client.v1.prompts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PromptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.prompts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.prompts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.prompts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.prompts.post>[0]
            options?: Parameters<typeof client.v1.prompts.post>[1]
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
  const mutationDefaults = getPostV1PromptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PromptsPromptIdentifierVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/prompts/{prompt_identifier}/versions', toValue(params), keyArgs] as const
}

export function getV1PromptsPromptIdentifierVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PromptsPromptIdentifierVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .prompts(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PromptsPromptIdentifierVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PromptsPromptIdentifierVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PromptsPromptIdentifierVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .prompts(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1PromptsPromptIdentifierVersionsMutationKey() {
  return ['v1', '/v1/prompts/{prompt_identifier}/versions', 'POST'] as const
}

export function getPostV1PromptsPromptIdentifierVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PromptsPromptIdentifierVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.prompts(toValue(params)).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PromptsPromptIdentifierVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[1]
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
  const mutationDefaults = getPostV1PromptsPromptIdentifierVersionsMutationOptions<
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

export function getV1PromptVersionsPromptVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>,
) {
  return ['v1', '/v1/prompt_versions/{prompt_version_id}', toValue(params)] as const
}

export function getV1PromptVersionsPromptVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PromptVersionsPromptVersionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .prompt_versions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PromptVersionsPromptVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PromptVersionsPromptVersionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PromptVersionsPromptVersionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .prompt_versions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PromptsPromptIdentifierTagsTagNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.prompts>['tags']>[0]>,
) {
  return [
    'v1',
    '/v1/prompts/{prompt_identifier}/tags/{tag_name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1PromptsPromptIdentifierTagsTagNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.prompts>['tags']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PromptsPromptIdentifierTagsTagNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .prompts(toValue(params))
        .tags(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PromptsPromptIdentifierTagsTagName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.prompts>['tags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PromptsPromptIdentifierTagsTagNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PromptsPromptIdentifierTagsTagNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .prompts(toValue(params))
          .tags(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PromptsPromptIdentifierLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
) {
  return ['v1', '/v1/prompts/{prompt_identifier}/latest', toValue(params)] as const
}

export function getV1PromptsPromptIdentifierLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.prompts>['latest']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PromptsPromptIdentifierLatestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .prompts(toValue(params))
        .latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PromptsPromptIdentifierLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PromptsPromptIdentifierLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.prompts>['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PromptsPromptIdentifierLatestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .prompts(toValue(params))
          .latest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PromptVersionsPromptVersionIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/prompt_versions/{prompt_version_id}/tags', toValue(params), keyArgs] as const
}

export function getV1PromptVersionsPromptVersionIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PromptVersionsPromptVersionIdTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .prompt_versions(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PromptVersionsPromptVersionIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PromptVersionsPromptVersionIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1PromptVersionsPromptVersionIdTagsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .prompt_versions(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1PromptVersionsPromptVersionIdTagsMutationKey() {
  return ['v1', '/v1/prompt_versions/{prompt_version_id}/tags', 'POST'] as const
}

export function getPostV1PromptVersionsPromptVersionIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PromptVersionsPromptVersionIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .prompt_versions(toValue(params))
        .tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PromptVersionsPromptVersionIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[1]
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
  const mutationDefaults = getPostV1PromptVersionsPromptVersionIdTagsMutationOptions<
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

export function getDeleteV1PromptVersionsPromptVersionIdTagsTagNameMutationKey() {
  return ['v1', '/v1/prompt_versions/{prompt_version_id}/tags/{tag_name}', 'DELETE'] as const
}

export function getDeleteV1PromptVersionsPromptVersionIdTagsTagNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PromptVersionsPromptVersionIdTagsTagNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .prompt_versions(toValue(params))
        .tags(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PromptVersionsPromptVersionIdTagsTagName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompt_versions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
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
  const mutationDefaults = getDeleteV1PromptVersionsPromptVersionIdTagsTagNameMutationOptions<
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

export function getDeleteV1PromptsPromptIdentifierMutationKey() {
  return ['v1', '/v1/prompts/{prompt_identifier}', 'DELETE'] as const
}

export function getDeleteV1PromptsPromptIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PromptsPromptIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.prompts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PromptsPromptIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[1]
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
  const mutationDefaults = getDeleteV1PromptsPromptIdentifierMutationOptions<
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

export function getPatchV1PromptsPromptIdentifierMutationKey() {
  return ['v1', '/v1/prompts/{prompt_identifier}', 'PATCH'] as const
}

export function getPatchV1PromptsPromptIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PromptsPromptIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.prompts(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PromptsPromptIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.prompts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[1]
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
  const mutationDefaults = getPatchV1PromptsPromptIdentifierMutationOptions<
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

export function getV1ProjectsQueryKey(options?: Parameters<typeof client.v1.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects', keyArgs] as const
}

export function getV1ProjectsQueryOptions(options?: Parameters<typeof client.v1.projects.get>[0]) {
  return {
    queryKey: getV1ProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.projects.get({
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

export function getPostV1ProjectsMutationKey() {
  return ['v1', '/v1/projects', 'POST'] as const
}

export function getPostV1ProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.projects.post>[0]
      options?: Parameters<typeof client.v1.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.projects.post>[0]
            options?: Parameters<typeof client.v1.projects.post>[1]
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
  const mutationDefaults = getPostV1ProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{project_identifier}', toValue(params)] as const
}

export function getV1ProjectsProjectIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdentifierQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProjectsProjectIdentifierMutationKey() {
  return ['v1', '/v1/projects/{project_identifier}', 'PUT'] as const
}

export function getPutV1ProjectsProjectIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsProjectIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsProjectIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['put']>[1]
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
  const mutationDefaults = getPutV1ProjectsProjectIdentifierMutationOptions<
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

export function getDeleteV1ProjectsProjectIdentifierMutationKey() {
  return ['v1', '/v1/projects/{project_identifier}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdentifierMutationOptions<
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

export function getPatchV1ProjectsProjectIdentifierRetentionMutationKey() {
  return ['v1', '/v1/projects/{project_identifier}/retention', 'PATCH'] as const
}

export function getPatchV1ProjectsProjectIdentifierRetentionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['retention']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['retention']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ProjectsProjectIdentifierRetentionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .retention.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ProjectsProjectIdentifierRetention<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['retention']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['retention']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[1]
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
  const mutationDefaults = getPatchV1ProjectsProjectIdentifierRetentionMutationOptions<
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

export function getV1ModelProvidersQueryKey() {
  return ['v1', '/v1/model_providers'] as const
}

export function getV1ModelProvidersQueryOptions(
  options?: Parameters<typeof client.v1.model_providers.get>[0],
) {
  return {
    queryKey: getV1ModelProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.model_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ModelProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.model_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.model_providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.model_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.model_providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ModelProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.model_providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ModelProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.model_providers.get({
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

export function getV1CustomModelProvidersQueryKey(
  options?: Parameters<typeof client.v1.custom_model_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/custom_model_providers', keyArgs] as const
}

export function getV1CustomModelProvidersQueryOptions(
  options?: Parameters<typeof client.v1.custom_model_providers.get>[0],
) {
  return {
    queryKey: getV1CustomModelProvidersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.custom_model_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CustomModelProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomModelProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.custom_model_providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CustomModelProvidersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.custom_model_providers.get({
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

export function getV1SessionsSessionIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sessions>[0]>,
) {
  return ['v1', '/v1/sessions/{session_identifier}', toValue(params)] as const
}

export function getV1SessionsSessionIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.sessions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SessionsSessionIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .sessions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SessionsSessionIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SessionsSessionIdentifierQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SessionsSessionIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .sessions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1SessionsSessionIdentifierMutationKey() {
  return ['v1', '/v1/sessions/{session_identifier}', 'DELETE'] as const
}

export function getDeleteV1SessionsSessionIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.sessions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SessionsSessionIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sessions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SessionsSessionIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[1]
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
  const mutationDefaults = getDeleteV1SessionsSessionIdentifierMutationOptions<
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

export function getPostV1SessionsDeleteMutationKey() {
  return ['v1', '/v1/sessions/delete', 'POST'] as const
}

export function getPostV1SessionsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sessions.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sessions.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.sessions.delete.post>[0]
      options?: Parameters<typeof client.v1.sessions.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SessionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sessions.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SessionsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sessions.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.sessions.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.sessions.delete.post>[0]
            options?: Parameters<typeof client.v1.sessions.delete.post>[1]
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
  const mutationDefaults = getPostV1SessionsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdentifierSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/sessions', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdentifierSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdentifierSessionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdentifierSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdentifierSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdentifierSessionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .sessions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1SessionAnnotationsMutationKey() {
  return ['v1', '/v1/session_annotations', 'POST'] as const
}

export function getPostV1SessionAnnotationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.session_annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.session_annotations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.session_annotations.post>[0]
      options?: Parameters<typeof client.v1.session_annotations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SessionAnnotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.session_annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SessionAnnotations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.session_annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.session_annotations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.session_annotations.post>[0]
            options?: Parameters<typeof client.v1.session_annotations.post>[1]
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
  const mutationDefaults = getPostV1SessionAnnotationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SessionNotesMutationKey() {
  return ['v1', '/v1/session_notes', 'POST'] as const
}

export function getPostV1SessionNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.session_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.session_notes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.session_notes.post>[0]
      options?: Parameters<typeof client.v1.session_notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SessionNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.session_notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SessionNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.session_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.session_notes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.session_notes.post>[0]
            options?: Parameters<typeof client.v1.session_notes.post>[1]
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
  const mutationDefaults = getPostV1SessionNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DocumentAnnotationsMutationKey() {
  return ['v1', '/v1/document_annotations', 'POST'] as const
}

export function getPostV1DocumentAnnotationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.document_annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.document_annotations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.document_annotations.post>[0]
      options?: Parameters<typeof client.v1.document_annotations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DocumentAnnotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.document_annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DocumentAnnotations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.document_annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.document_annotations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.document_annotations.post>[0]
            options?: Parameters<typeof client.v1.document_annotations.post>[1]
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
  const mutationDefaults = getPostV1DocumentAnnotationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UserQueryKey() {
  return ['v1', '/v1/user'] as const
}

export function getV1UserQueryOptions(options?: Parameters<typeof client.v1.user.get>[0]) {
  return {
    queryKey: getV1UserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1User<
  TData = Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
          ReturnType<typeof getV1UserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.user.get({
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

export function getV1UsersQueryKey(options?: Parameters<typeof client.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users', keyArgs] as const
}

export function getV1UsersQueryOptions(options?: Parameters<typeof client.v1.users.get>[0]) {
  return {
    queryKey: getV1UsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
          ReturnType<typeof getV1UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.users.get({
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

export function getPostV1UsersMutationKey() {
  return ['v1', '/v1/users', 'POST'] as const
}

export function getPostV1UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.users.post>[0]
      options?: Parameters<typeof client.v1.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.users.post>[0]
            options?: Parameters<typeof client.v1.users.post>[1]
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
  const mutationDefaults = getPostV1UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1UsersUserIdMutationKey() {
  return ['v1', '/v1/users/{user_id}', 'DELETE'] as const
}

export function getDeleteV1UsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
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
  const mutationDefaults = getDeleteV1UsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1SecretsMutationKey() {
  return ['v1', '/v1/secrets', 'PUT'] as const
}

export function getPutV1SecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.secrets.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.secrets.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.secrets.put>[0]
      options?: Parameters<typeof client.v1.secrets.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.secrets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.secrets.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.secrets.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.secrets.put>[0]
            options?: Parameters<typeof client.v1.secrets.put>[1]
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
  const mutationDefaults = getPutV1SecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UserApiKeysQueryKey() {
  return ['v1', '/v1/user/api_keys'] as const
}

export function getV1UserApiKeysQueryOptions(
  options?: Parameters<typeof client.v1.user.api_keys.get>[0],
) {
  return {
    queryKey: getV1UserApiKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.user.api_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1UserApiKeys<
  TData = Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>, { error: null }>['data'],
          ReturnType<typeof getV1UserApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.user.api_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UserApiKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.user.api_keys.get({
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

export function getPostV1UserApiKeysMutationKey() {
  return ['v1', '/v1/user/api_keys', 'POST'] as const
}

export function getPostV1UserApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.user.api_keys.post>[0]
      options?: Parameters<typeof client.v1.user.api_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UserApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.user.api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UserApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.user.api_keys.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.user.api_keys.post>[0]
            options?: Parameters<typeof client.v1.user.api_keys.post>[1]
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
  const mutationDefaults = getPostV1UserApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersApiKeysQueryKey(
  options?: Parameters<typeof client.v1.users.api_keys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/api_keys', keyArgs] as const
}

export function getV1UsersApiKeysQueryOptions(
  options?: Parameters<typeof client.v1.users.api_keys.get>[0],
) {
  return {
    queryKey: getV1UsersApiKeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.users.api_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersApiKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.api_keys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.api_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.users.api_keys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.users.api_keys.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.api_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UsersApiKeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.users.api_keys.get({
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

export function getDeleteV1UserApiKeysApiKeyIdMutationKey() {
  return ['v1', '/v1/user/api_keys/{api_key_id}', 'DELETE'] as const
}

export function getDeleteV1UserApiKeysApiKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.user.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.user.api_keys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.user.api_keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UserApiKeysApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.user.api_keys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UserApiKeysApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.user.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.user.api_keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.user.api_keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[1]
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
  const mutationDefaults = getDeleteV1UserApiKeysApiKeyIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1SystemApiKeysQueryKey() {
  return ['v1', '/v1/system/api_keys'] as const
}

export function getV1SystemApiKeysQueryOptions(
  options?: Parameters<typeof client.v1.system.api_keys.get>[0],
) {
  return {
    queryKey: getV1SystemApiKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.system.api_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SystemApiKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.system.api_keys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.system.api_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.system.api_keys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.system.api_keys.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SystemApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.system.api_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SystemApiKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.system.api_keys.get({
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

export function getPostV1SystemApiKeysMutationKey() {
  return ['v1', '/v1/system/api_keys', 'POST'] as const
}

export function getPostV1SystemApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.system.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.system.api_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.system.api_keys.post>[0]
      options?: Parameters<typeof client.v1.system.api_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SystemApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.system.api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SystemApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.system.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.system.api_keys.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.system.api_keys.post>[0]
            options?: Parameters<typeof client.v1.system.api_keys.post>[1]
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
  const mutationDefaults = getPostV1SystemApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SystemApiKeysApiKeyIdMutationKey() {
  return ['v1', '/v1/system/api_keys/{api_key_id}', 'DELETE'] as const
}

export function getDeleteV1SystemApiKeysApiKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.system.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.system.api_keys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.system.api_keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SystemApiKeysApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.system.api_keys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SystemApiKeysApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.system.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.system.api_keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.system.api_keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[1]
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
  const mutationDefaults = getDeleteV1SystemApiKeysApiKeyIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1ChatCompletionsMutationKey() {
  return ['v1', '/v1/chat/completions', 'POST'] as const
}

export function getPostV1ChatCompletionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.chat.completions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.chat.completions.post>[0]
      options?: Parameters<typeof client.v1.chat.completions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ChatCompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.chat.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ChatCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.chat.completions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.chat.completions.post>[0]
            options?: Parameters<typeof client.v1.chat.completions.post>[1]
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
  const mutationDefaults = getPostV1ChatCompletionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthLoginMutationKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function getPostAuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.login.post>[0]
      options?: Parameters<typeof client.auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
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
  const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthLogoutQueryKey() {
  return ['auth', '/auth/logout'] as const
}

export function getAuthLogoutQueryOptions(options?: Parameters<typeof client.auth.logout.get>[0]) {
  return {
    queryKey: getAuthLogoutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthLogout<
  TData = Extract<Awaited<ReturnType<typeof client.auth.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.logout.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthLogoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthLogoutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.logout.get({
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

export function getPostAuthRefreshMutationKey() {
  return ['auth', '/auth/refresh', 'POST'] as const
}

export function getPostAuthRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.refresh.post>[0]
      options?: Parameters<typeof client.auth.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.refresh.post>[0]
            options?: Parameters<typeof client.auth.refresh.post>[1]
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
  const mutationDefaults = getPostAuthRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthPasswordResetEmailMutationKey() {
  return ['auth', '/auth/password-reset-email', 'POST'] as const
}

export function getPostAuthPasswordResetEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['password-reset-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth)['password-reset-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.auth)['password-reset-email']['post']>[0]
      options?: Parameters<(typeof client.auth)['password-reset-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthPasswordResetEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['password-reset-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthPasswordResetEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['password-reset-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth)['password-reset-email']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.auth)['password-reset-email']['post']>[0]
            options?: Parameters<(typeof client.auth)['password-reset-email']['post']>[1]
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
  const mutationDefaults = getPostAuthPasswordResetEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthPasswordResetMutationKey() {
  return ['auth', '/auth/password-reset', 'POST'] as const
}

export function getPostAuthPasswordResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['password-reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth)['password-reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.auth)['password-reset']['post']>[0]
      options?: Parameters<(typeof client.auth)['password-reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['password-reset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthPasswordReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['password-reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth)['password-reset']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.auth)['password-reset']['post']>[0]
            options?: Parameters<(typeof client.auth)['password-reset']['post']>[1]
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
  const mutationDefaults = getPostAuthPasswordResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthLdapLoginMutationKey() {
  return ['auth', '/auth/ldap/login', 'POST'] as const
}

export function getPostAuthLdapLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.ldap.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.ldap.login.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.ldap.login.post>[0]
      options?: Parameters<typeof client.auth.ldap.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLdapLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.ldap.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthLdapLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.ldap.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.ldap.login.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.ldap.login.post>[0]
            options?: Parameters<typeof client.auth.ldap.login.post>[1]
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
  const mutationDefaults = getPostAuthLdapLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauth2IdpNameLoginQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.oauth2>[0]>,
  options?: Parameters<ReturnType<typeof client.oauth2>['login']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/{idp_name}/login', toValue(params), keyArgs] as const
}

export function getOauth2IdpNameLoginQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.oauth2>[0]>,
  options?: Parameters<ReturnType<typeof client.oauth2>['login']['get']>[0],
) {
  return {
    queryKey: computed(() => getOauth2IdpNameLoginQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .oauth2(toValue(params))
        .login.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOauth2IdpNameLogin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.oauth2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth2IdpNameLoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oauth2>['login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOauth2IdpNameLoginQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .oauth2(toValue(params))
          .login.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOauth2IdpNameLoginMutationKey() {
  return ['oauth2', '/oauth2/{idp_name}/login', 'POST'] as const
}

export function getPostOauth2IdpNameLoginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.oauth2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[0]
      options?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2IdpNameLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2(toValue(params)).login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2IdpNameLogin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.oauth2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[0]
            options?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[1]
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
  const mutationDefaults = getPostOauth2IdpNameLoginMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauth2IdpNameTokensQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.oauth2>[0]>,
  options: Parameters<ReturnType<typeof client.oauth2>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/{idp_name}/tokens', toValue(params), keyArgs] as const
}

export function getOauth2IdpNameTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.oauth2>[0]>,
  options: Parameters<ReturnType<typeof client.oauth2>['tokens']['get']>[0],
) {
  return {
    queryKey: computed(() => getOauth2IdpNameTokensQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .oauth2(toValue(params))
        .tokens.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOauth2IdpNameTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.oauth2>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth2IdpNameTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.oauth2>['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOauth2IdpNameTokensQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .oauth2(toValue(params))
          .tokens.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAgentsServerSessionsSessionIdChatMutationKey() {
  return ['agents', '/agents/server/sessions/{session_id}/chat', 'POST'] as const
}

export function getPostAgentsServerSessionsSessionIdChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.server.sessions>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.agents.server.sessions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agents.server.sessions>['chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.agents.server.sessions>['chat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.agents.server.sessions>['chat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentsServerSessionsSessionIdChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agents.server
        .sessions(toValue(params))
        .chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentsServerSessionsSessionIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.server.sessions>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agents.server.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agents.server.sessions>['chat']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.agents.server.sessions>['chat']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.agents.server.sessions>['chat']['post']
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
  const mutationDefaults = getPostAgentsServerSessionsSessionIdChatMutationOptions<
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

export function getV1AgentSessionsQueryKey(
  options?: Parameters<typeof client.v1.agent_sessions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agent_sessions', keyArgs] as const
}

export function getV1AgentSessionsQueryOptions(
  options?: Parameters<typeof client.v1.agent_sessions.get>[0],
) {
  return {
    queryKey: getV1AgentSessionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.agent_sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AgentSessions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.agent_sessions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agent_sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.agent_sessions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.agent_sessions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AgentSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.agent_sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AgentSessionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.agent_sessions.get({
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

export function getPostV1AgentSessionsMutationKey() {
  return ['v1', '/v1/agent_sessions', 'POST'] as const
}

export function getPostV1AgentSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agent_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.agent_sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.agent_sessions.post>[0]
      options?: Parameters<typeof client.v1.agent_sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agent_sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agent_sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.agent_sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.agent_sessions.post>[0]
            options?: Parameters<typeof client.v1.agent_sessions.post>[1]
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
  const mutationDefaults = getPostV1AgentSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AgentSessionsSessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
) {
  return ['v1', '/v1/agent_sessions/{session_id}', toValue(params)] as const
}

export function getV1AgentSessionsSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AgentSessionsSessionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .agent_sessions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AgentSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AgentSessionsSessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AgentSessionsSessionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .agent_sessions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1AgentSessionsSessionIdMutationKey() {
  return ['v1', '/v1/agent_sessions/{session_id}', 'PATCH'] as const
}

export function getPatchV1AgentSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AgentSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agent_sessions(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AgentSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[1]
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
  const mutationDefaults = getPatchV1AgentSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AgentSessionsSessionIdMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agent_sessions/{session_id}/messages', toValue(params), keyArgs] as const
}

export function getV1AgentSessionsSessionIdMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AgentSessionsSessionIdMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .agent_sessions(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AgentSessionsSessionIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AgentSessionsSessionIdMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AgentSessionsSessionIdMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .agent_sessions(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AgentSessionsSessionIdCompactMutationKey() {
  return ['v1', '/v1/agent_sessions/{session_id}/compact', 'POST'] as const
}

export function getPostV1AgentSessionsSessionIdCompactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentSessionsSessionIdCompactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .agent_sessions(toValue(params))
        .compact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentSessionsSessionIdCompact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[1]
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
  const mutationDefaults = getPostV1AgentSessionsSessionIdCompactMutationOptions<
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

export function getPostV1AgentSessionsSessionIdToolOutputsMutationKey() {
  return ['v1', '/v1/agent_sessions/{session_id}/tool_outputs', 'POST'] as const
}

export function getPostV1AgentSessionsSessionIdToolOutputsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentSessionsSessionIdToolOutputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .agent_sessions(toValue(params))
        .tool_outputs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentSessionsSessionIdToolOutputs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']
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
  const mutationDefaults = getPostV1AgentSessionsSessionIdToolOutputsMutationOptions<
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

export function getPostV1AgentSessionsSessionIdToolApprovalsMutationKey() {
  return ['v1', '/v1/agent_sessions/{session_id}/tool_approvals', 'POST'] as const
}

export function getPostV1AgentSessionsSessionIdToolApprovalsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentSessionsSessionIdToolApprovalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .agent_sessions(toValue(params))
        .tool_approvals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentSessionsSessionIdToolApprovals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']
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
  const mutationDefaults = getPostV1AgentSessionsSessionIdToolApprovalsMutationOptions<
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

export function getPostV1AgentSessionsSessionIdChatMutationKey() {
  return ['v1', '/v1/agent_sessions/{session_id}/chat', 'POST'] as const
}

export function getPostV1AgentSessionsSessionIdChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentSessionsSessionIdChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .agent_sessions(toValue(params))
        .chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentSessionsSessionIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agent_sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[1]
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
  const mutationDefaults = getPostV1AgentSessionsSessionIdChatMutationOptions<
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

export function getArizePhoenixVersionQueryKey() {
  return ['arize_phoenix_version', '/arize_phoenix_version'] as const
}

export function getArizePhoenixVersionQueryOptions(
  options?: Parameters<typeof client.arize_phoenix_version.get>[0],
) {
  return {
    queryKey: getArizePhoenixVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.arize_phoenix_version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArizePhoenixVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.arize_phoenix_version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.arize_phoenix_version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.arize_phoenix_version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.arize_phoenix_version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArizePhoenixVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.arize_phoenix_version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArizePhoenixVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.arize_phoenix_version.get({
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

export function getHealthzQueryKey() {
  return ['healthz', '/healthz'] as const
}

export function getHealthzQueryOptions(options?: Parameters<typeof client.healthz.get>[0]) {
  return {
    queryKey: getHealthzQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.healthz.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthz<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthzQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthzQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.healthz.get({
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

export function getReadyzQueryKey() {
  return ['readyz', '/readyz'] as const
}

export function getReadyzQueryOptions(options?: Parameters<typeof client.readyz.get>[0]) {
  return {
    queryKey: getReadyzQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.readyz.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReadyz<
  TData = Extract<Awaited<ReturnType<typeof client.readyz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.readyz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.readyz.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.readyz.get>>, { error: null }>['data'],
          ReturnType<typeof getReadyzQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.readyz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReadyzQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.readyz.get({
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
