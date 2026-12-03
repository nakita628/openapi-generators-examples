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

export function getVersionsKey() {
  return ['versions'] as const
}

export function getPostVersionsPublishAnonMutationKey() {
  return ['versions', '/versions/publish/anon', 'POST'] as const
}

export function getPostVersionsPublishAnonMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.publish.anon.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.versions.publish.anon.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.versions.publish.anon.post>[0]
      options?: Parameters<typeof client.versions.publish.anon.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionsPublishAnonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions.publish.anon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionsPublishAnon<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.publish.anon.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.versions.publish.anon.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.versions.publish.anon.post>[0]
            options?: Parameters<typeof client.versions.publish.anon.post>[1]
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
  const mutationDefaults = getPostVersionsPublishAnonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVersionsVersionIdExportFormatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.versions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.versions>['export']>[0]>,
) {
  return [
    'versions',
    '/versions/{versionId}/export/{format}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVersionsVersionIdExportFormatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.versions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.versions>['export']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.versions>['export']>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionsVersionIdExportFormatQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .versions(toValue(params))
        .export(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionsVersionIdExportFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.versions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.versions>['export']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionsVersionIdExportFormatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.versions>['export']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionsVersionIdExportFormatQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .versions(toValue(params))
          .export(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutVersionsVersionIdImportMutationKey() {
  return ['versions', '/versions/{versionId}/import', 'PUT'] as const
}

export function getPutVersionsVersionIdImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.versions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.versions>['import']['put']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['import']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVersionsVersionIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(toValue(params)).import.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVersionsVersionIdImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.versions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.versions>['import']['put']>[0]
            options?: Parameters<ReturnType<typeof client.versions>['import']['put']>[1]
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
  const mutationDefaults = getPutVersionsVersionIdImportMutationOptions<TError, TOnMutateResult>(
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

export function getPostVersionsVersionIdPublishMutationKey() {
  return ['versions', '/versions/{versionId}/publish', 'POST'] as const
}

export function getPostVersionsVersionIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.versions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionsVersionIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(toValue(params)).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionsVersionIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.versions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[1]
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
  const mutationDefaults = getPostVersionsVersionIdPublishMutationOptions<TError, TOnMutateResult>(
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

export function getPutVersionsVersionIdUnpublishMutationKey() {
  return ['versions', '/versions/{versionId}/unpublish', 'PUT'] as const
}

export function getPutVersionsVersionIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.versions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVersionsVersionIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(toValue(params)).unpublish.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVersionsVersionIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.versions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[0]
            options?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[1]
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
  const mutationDefaults = getPutVersionsVersionIdUnpublishMutationOptions<TError, TOnMutateResult>(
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
