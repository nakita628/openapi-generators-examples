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

export function getCmsKey() {
  return ['cms'] as const
}

export function getPostCmsSourceCode202609ExtractAsyncMutationKey() {
  return ['cms', '/cms/source-code/2026-09/extract/async', 'POST'] as const
}

export function getPostCmsSourceCode202609ExtractAsyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>[0]
      options?: Parameters<
        (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsSourceCode202609ExtractAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']['2026-09'].extract.async.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsSourceCode202609ExtractAsync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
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
  const mutationDefaults = getPostCmsSourceCode202609ExtractAsyncMutationOptions<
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

export function getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0]
  >,
) {
  return [
    'cms',
    '/cms/source-code/2026-09/extract/async/tasks/{taskId}/status',
    toValue(params),
  ] as const
}

export function getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms['source-code']['2026-09'].extract.async
        .tasks(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCmsSourceCode202609ExtractAsyncTasksTaskIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
                >['status']['get']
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
                  (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms['source-code']['2026-09'].extract.async
          .tasks(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCmsSourceCode202609EnvironmentContentPathQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0]
  >,
) {
  return [
    'cms',
    '/cms/source-code/2026-09/{environment}/content/{path}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCmsSourceCode202609EnvironmentContentPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCmsSourceCode202609EnvironmentContentPathQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](toValue(params))
        .content(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCmsSourceCode202609EnvironmentContentPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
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
                  ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsSourceCode202609EnvironmentContentPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCmsSourceCode202609EnvironmentContentPathQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](toValue(params))
          .content(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCmsSourceCode202609EnvironmentContentPathMutationKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', 'PUT'] as const
}

export function getPutCmsSourceCode202609EnvironmentContentPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCmsSourceCode202609EnvironmentContentPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](toValue(params))
        .content(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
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
  const mutationDefaults = getPutCmsSourceCode202609EnvironmentContentPathMutationOptions<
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

export function getPostCmsSourceCode202609EnvironmentContentPathMutationKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', 'POST'] as const
}

export function getPostCmsSourceCode202609EnvironmentContentPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsSourceCode202609EnvironmentContentPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](toValue(params))
        .content(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['post']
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
  const mutationDefaults = getPostCmsSourceCode202609EnvironmentContentPathMutationOptions<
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

export function getDeleteCmsSourceCode202609EnvironmentContentPathMutationKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', 'DELETE'] as const
}

export function getDeleteCmsSourceCode202609EnvironmentContentPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsSourceCode202609EnvironmentContentPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](toValue(params))
        .content(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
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
  const mutationDefaults = getDeleteCmsSourceCode202609EnvironmentContentPathMutationOptions<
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

export function getCmsSourceCode202609EnvironmentMetadataPathQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/source-code/2026-09/{environment}/metadata/{path}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCmsSourceCode202609EnvironmentMetadataPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCmsSourceCode202609EnvironmentMetadataPathQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](toValue(params))
        .metadata(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCmsSourceCode202609EnvironmentMetadataPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']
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
                  ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsSourceCode202609EnvironmentMetadataPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCmsSourceCode202609EnvironmentMetadataPathQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](toValue(params))
          .metadata(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCmsSourceCode202609EnvironmentValidatePathMutationKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/validate/{path}', 'POST'] as const
}

export function getPostCmsSourceCode202609EnvironmentValidatePathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsSourceCode202609EnvironmentValidatePathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](toValue(params))
        .validate(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsSourceCode202609EnvironmentValidatePath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms)['source-code']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
              >['post']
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
  const mutationDefaults = getPostCmsSourceCode202609EnvironmentValidatePathMutationOptions<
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
