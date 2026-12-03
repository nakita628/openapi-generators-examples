import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getServiceInfoKey() {
  return ['service-info'] as const
}

export function getToolClassesKey() {
  return ['toolClasses'] as const
}

export function getToolsKey() {
  return ['tools'] as const
}

export function getServiceInfoQueryKey() {
  return ['service-info', '/service-info'] as const
}

export function getServiceInfoQueryOptions(
  options?: Parameters<(typeof client)['service-info']['get']>[0],
) {
  return {
    queryKey: getServiceInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['service-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServiceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['service-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['service-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['service-info'].get({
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

export function getToolsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: Parameters<ReturnType<typeof client.tools>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools/{id}', toValue(params), keyArgs] as const
}

export function getToolsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: Parameters<ReturnType<typeof client.tools>['get']>[0],
) {
  return {
    queryKey: computed(() => getToolsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: Parameters<ReturnType<typeof client.tools>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools/{id}/versions', toValue(params), keyArgs] as const
}

export function getToolsIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: Parameters<ReturnType<typeof client.tools>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolsIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
) {
  return ['tools', '/tools/{id}/versions/{version_id}', toValue(params), toValue(params2)] as const
}

export function getToolsIdVersionsVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getToolsIdVersionsVersionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolsIdVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsIdVersionsVersionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsVersionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolsQueryKey(options?: Parameters<typeof client.tools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools', keyArgs] as const
}

export function getToolsQueryOptions(options?: Parameters<typeof client.tools.get>[0]) {
  return {
    queryKey: getToolsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTools<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
          ReturnType<typeof getToolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools.get({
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

export function getToolsIdVersionsVersionIdTypeDescriptorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
) {
  return [
    'tools',
    '/tools/{id}/versions/{version_id}/{type}/descriptor',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getToolsIdVersionsVersionIdTypeDescriptorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolsIdVersionsVersionIdTypeDescriptorQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .versions(toValue(params2))(toValue(params3))
        .descriptor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolsIdVersionsVersionIdTypeDescriptor<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.tools>['versions']>
                >['descriptor']['get']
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
                  ReturnType<ReturnType<typeof client.tools>['versions']>
                >['descriptor']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolsIdVersionsVersionIdTypeDescriptorQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .versions(toValue(params2))(toValue(params3))
          .descriptor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']>[0]
  >,
) {
  return [
    'tools',
    '/tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .versions(toValue(params2))(toValue(params3))
        .descriptor(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolsIdVersionsVersionIdTypeDescriptorRelativePath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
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
                  ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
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
        getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .versions(toValue(params2))(toValue(params3))
          .descriptor(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdTypeTestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
) {
  return [
    'tools',
    '/tools/{id}/versions/{version_id}/{type}/tests',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getToolsIdVersionsVersionIdTypeTestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolsIdVersionsVersionIdTypeTestsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .versions(toValue(params2))(toValue(params3))
        .tests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolsIdVersionsVersionIdTypeTests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsIdVersionsVersionIdTypeTestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolsIdVersionsVersionIdTypeTestsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .versions(toValue(params2))(toValue(params3))
          .tests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdTypeFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tools',
    '/tools/{id}/versions/{version_id}/{type}/files',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getToolsIdVersionsVersionIdTypeFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolsIdVersionsVersionIdTypeFilesQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .versions(toValue(params2))(toValue(params3))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolsIdVersionsVersionIdTypeFiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsIdVersionsVersionIdTypeFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolsIdVersionsVersionIdTypeFilesQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .versions(toValue(params2))(toValue(params3))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdContainerfileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
) {
  return [
    'tools',
    '/tools/{id}/versions/{version_id}/containerfile',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getToolsIdVersionsVersionIdContainerfileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getToolsIdVersionsVersionIdContainerfileQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tools(toValue(params))
        .versions(toValue(params2))
        .containerfile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolsIdVersionsVersionIdContainerfile<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tools>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsIdVersionsVersionIdContainerfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsVersionIdContainerfileQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tools(toValue(params))
          .versions(toValue(params2))
          .containerfile.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolClassesQueryKey() {
  return ['toolClasses', '/toolClasses'] as const
}

export function getToolClassesQueryOptions(options?: Parameters<typeof client.toolClasses.get>[0]) {
  return {
    queryKey: getToolClassesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolClasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolClasses<
  TData = Extract<Awaited<ReturnType<typeof client.toolClasses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.toolClasses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.toolClasses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.toolClasses.get>>, { error: null }>['data'],
          ReturnType<typeof getToolClassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.toolClasses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolClassesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolClasses.get({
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
