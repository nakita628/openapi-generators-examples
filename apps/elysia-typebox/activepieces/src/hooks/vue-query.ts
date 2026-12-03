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

export function getV1FoldersQueryKey(options: Parameters<typeof client.v1.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/folders', keyArgs] as const
}

export function getV1FoldersQueryOptions(options: Parameters<typeof client.v1.folders.get>[0]) {
  return {
    queryKey: getV1FoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.folders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Folders<
  TData = Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
          ReturnType<typeof getV1FoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.folders.get({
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

export function getPostV1FoldersMutationKey() {
  return ['v1', '/v1/folders', 'POST'] as const
}

export function getPostV1FoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.folders.post>[0]
      options?: Parameters<typeof client.v1.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.folders.post>[0]
            options?: Parameters<typeof client.v1.folders.post>[1]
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
  const mutationDefaults = getPostV1FoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FoldersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
) {
  return ['v1', '/v1/folders/{id}', toValue(params)] as const
}

export function getV1FoldersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.folders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FoldersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .folders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FoldersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FoldersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .folders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FoldersIdMutationKey() {
  return ['v1', '/v1/folders/{id}', 'POST'] as const
}

export function getPostV1FoldersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.folders>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.folders>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.folders>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.folders>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.folders>['post']>[1]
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
  const mutationDefaults = getPostV1FoldersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1FoldersIdMutationKey() {
  return ['v1', '/v1/folders/{id}', 'DELETE'] as const
}

export function getDeleteV1FoldersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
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
  const mutationDefaults = getDeleteV1FoldersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FlowsQueryKey(options: Parameters<typeof client.v1.flows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flows', keyArgs] as const
}

export function getV1FlowsQueryOptions(options: Parameters<typeof client.v1.flows.get>[0]) {
  return {
    queryKey: getV1FlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Flows<
  TData = Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
          ReturnType<typeof getV1FlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.flows.get({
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

export function getPostV1FlowsMutationKey() {
  return ['v1', '/v1/flows', 'POST'] as const
}

export function getPostV1FlowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.flows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.flows.post>[0]
      options?: Parameters<typeof client.v1.flows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Flows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.flows.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.flows.post>[0]
            options?: Parameters<typeof client.v1.flows.post>[1]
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
  const mutationDefaults = getPostV1FlowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FlowsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flows/{id}', toValue(params), keyArgs] as const
}

export function getV1FlowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FlowsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .flows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FlowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FlowsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .flows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FlowsIdMutationKey() {
  return ['v1', '/v1/flows/{id}', 'POST'] as const
}

export function getPostV1FlowsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.flows>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FlowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.flows>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.flows>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['post']>[1]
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
  const mutationDefaults = getPostV1FlowsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1FlowsIdMutationKey() {
  return ['v1', '/v1/flows/{id}', 'DELETE'] as const
}

export function getDeleteV1FlowsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FlowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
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
  const mutationDefaults = getDeleteV1FlowsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FlowsIdTemplateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.flows>['template']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flows/{id}/template', toValue(params), keyArgs] as const
}

export function getV1FlowsIdTemplateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.flows>['template']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FlowsIdTemplateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .flows(toValue(params))
        .template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FlowsIdTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.flows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FlowsIdTemplateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.flows>['template']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FlowsIdTemplateQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .flows(toValue(params))
          .template.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1SampleDataTestStepMutationKey() {
  return ['v1', '/v1/sample-data/test-step', 'POST'] as const
}

export function getPostV1SampleDataTestStepMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sample-data']['test-step']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sample-data']['test-step']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[0]
      options?: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SampleDataTestStepMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sample-data']['test-step'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SampleDataTestStep<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sample-data']['test-step']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['sample-data']['test-step']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[0]
            options?: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[1]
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
  const mutationDefaults = getPostV1SampleDataTestStepMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SampleDataQueryKey(
  options: Parameters<(typeof client.v1)['sample-data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sample-data', keyArgs] as const
}

export function getV1SampleDataQueryOptions(
  options: Parameters<(typeof client.v1)['sample-data']['get']>[0],
) {
  return {
    queryKey: getV1SampleDataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['sample-data'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SampleData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SampleDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['sample-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SampleDataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['sample-data'].get({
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

export function getV1FlowRunsQueryKey(
  options: Parameters<(typeof client.v1)['flow-runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flow-runs', keyArgs] as const
}

export function getV1FlowRunsQueryOptions(
  options: Parameters<(typeof client.v1)['flow-runs']['get']>[0],
) {
  return {
    queryKey: getV1FlowRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['flow-runs'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FlowRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FlowRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['flow-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FlowRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['flow-runs'].get({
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

export function getV1FlowRunsCountByStatusQueryKey(
  options: Parameters<(typeof client.v1)['flow-runs']['count-by-status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flow-runs/count-by-status', keyArgs] as const
}

export function getV1FlowRunsCountByStatusQueryOptions(
  options: Parameters<(typeof client.v1)['flow-runs']['count-by-status']['get']>[0],
) {
  return {
    queryKey: getV1FlowRunsCountByStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['flow-runs']['count-by-status'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FlowRunsCountByStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FlowRunsCountByStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['flow-runs']['count-by-status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FlowRunsCountByStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['flow-runs']['count-by-status'].get({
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

export function getV1FlowRunsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['flow-runs']>[0]>,
) {
  return ['v1', '/v1/flow-runs/{id}', toValue(params)] as const
}

export function getV1FlowRunsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['flow-runs']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['flow-runs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FlowRunsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['flow-runs'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FlowRunsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['flow-runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FlowRunsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['flow-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FlowRunsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['flow-runs'](toValue(params)).get({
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

export function getPostV1FlowRunsCancelMutationKey() {
  return ['v1', '/v1/flow-runs/cancel', 'POST'] as const
}

export function getPostV1FlowRunsCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['flow-runs']['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['flow-runs']['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[0]
      options?: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowRunsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['flow-runs'].cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FlowRunsCancel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['flow-runs']['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['flow-runs']['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[0]
            options?: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[1]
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
  const mutationDefaults = getPostV1FlowRunsCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppConnectionsQueryKey(
  options: Parameters<(typeof client.v1)['app-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/app-connections', keyArgs] as const
}

export function getV1AppConnectionsQueryOptions(
  options: Parameters<(typeof client.v1)['app-connections']['get']>[0],
) {
  return {
    queryKey: getV1AppConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['app-connections'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['app-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['app-connections'].get({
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

export function getPostV1AppConnectionsMutationKey() {
  return ['v1', '/v1/app-connections', 'POST'] as const
}

export function getPostV1AppConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['app-connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['app-connections']['post']>[0]
      options?: Parameters<(typeof client.v1)['app-connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['app-connections'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['app-connections']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['app-connections']['post']>[0]
            options?: Parameters<(typeof client.v1)['app-connections']['post']>[1]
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
  const mutationDefaults = getPostV1AppConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppConnectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['app-connections']>[0]>,
) {
  return ['v1', '/v1/app-connections/{id}', toValue(params)] as const
}

export function getV1AppConnectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['app-connections']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppConnectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['app-connections'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['app-connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppConnectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppConnectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['app-connections'](toValue(params)).get({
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

export function getPostV1AppConnectionsIdMutationKey() {
  return ['v1', '/v1/app-connections/{id}', 'POST'] as const
}

export function getPostV1AppConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['app-connections']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['app-connections'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['app-connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[1]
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
  const mutationDefaults = getPostV1AppConnectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AppConnectionsIdMutationKey() {
  return ['v1', '/v1/app-connections/{id}', 'DELETE'] as const
}

export function getDeleteV1AppConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['app-connections']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['app-connections'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['app-connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppConnectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppConnectionsOwnersQueryKey(
  options: Parameters<(typeof client.v1)['app-connections']['owners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/app-connections/owners', keyArgs] as const
}

export function getV1AppConnectionsOwnersQueryOptions(
  options: Parameters<(typeof client.v1)['app-connections']['owners']['get']>[0],
) {
  return {
    queryKey: getV1AppConnectionsOwnersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['app-connections'].owners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppConnectionsOwners<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppConnectionsOwnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['app-connections']['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppConnectionsOwnersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['app-connections'].owners.get({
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

export function getPostV1AppConnectionsReplaceMutationKey() {
  return ['v1', '/v1/app-connections/replace', 'POST'] as const
}

export function getPostV1AppConnectionsReplaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['replace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['app-connections']['replace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[0]
      options?: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppConnectionsReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['app-connections'].replace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppConnectionsReplace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['replace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['app-connections']['replace']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[0]
            options?: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[1]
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
  const mutationDefaults = getPostV1AppConnectionsReplaceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AppConnectionsOauth2AuthorizationUrlMutationKey() {
  return ['v1', '/v1/app-connections/oauth2/authorization-url', 'POST'] as const
}

export function getPostV1AppConnectionsOauth2AuthorizationUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppConnectionsOauth2AuthorizationUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['app-connections'].oauth2['authorization-url'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppConnectionsOauth2AuthorizationUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']>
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
              ReturnType<
                (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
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
  const mutationDefaults = getPostV1AppConnectionsOauth2AuthorizationUrlMutationOptions<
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

export function getV1VariablesQueryKey(options: Parameters<typeof client.v1.variables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/variables', keyArgs] as const
}

export function getV1VariablesQueryOptions(options: Parameters<typeof client.v1.variables.get>[0]) {
  return {
    queryKey: getV1VariablesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.variables.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Variables<
  TData = Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.variables.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
          ReturnType<typeof getV1VariablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1VariablesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.variables.get({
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

export function getPostV1VariablesMutationKey() {
  return ['v1', '/v1/variables', 'POST'] as const
}

export function getPostV1VariablesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.variables.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.variables.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.variables.post>[0]
      options?: Parameters<typeof client.v1.variables.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.variables.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.variables.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.variables.post>[0]
            options?: Parameters<typeof client.v1.variables.post>[1]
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
  const mutationDefaults = getPostV1VariablesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1VariablesIdMutationKey() {
  return ['v1', '/v1/variables/{id}', 'POST'] as const
}

export function getPostV1VariablesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.variables>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.variables>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.variables>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VariablesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.variables(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1VariablesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.variables>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.variables>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.variables>['post']>[1]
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
  const mutationDefaults = getPostV1VariablesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1VariablesIdMutationKey() {
  return ['v1', '/v1/variables/{id}', 'DELETE'] as const
}

export function getDeleteV1VariablesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1VariablesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.variables(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1VariablesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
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
  const mutationDefaults = getDeleteV1VariablesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PlatformsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.platforms>[0]>,
) {
  return ['v1', '/v1/platforms/{id}', toValue(params)] as const
}

export function getV1PlatformsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.platforms>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.platforms>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PlatformsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .platforms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PlatformsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.platforms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PlatformsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.platforms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PlatformsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .platforms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdMcpServerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{projectId}/mcp-server', toValue(params)] as const
}

export function getV1ProjectsProjectIdMcpServerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdMcpServerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['mcp-server'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdMcpServer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdMcpServerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdMcpServerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          ['mcp-server'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectIdMcpServerMutationKey() {
  return ['v1', '/v1/projects/{projectId}/mcp-server', 'POST'] as const
}

export function getPostV1ProjectsProjectIdMcpServerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdMcpServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['mcp-server'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdMcpServer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[1]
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
  const mutationDefaults = getPostV1ProjectsProjectIdMcpServerMutationOptions<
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

export function getPostV1ProjectsProjectIdMcpServerRotateMutationKey() {
  return ['v1', '/v1/projects/{projectId}/mcp-server/rotate', 'POST'] as const
}

export function getPostV1ProjectsProjectIdMcpServerRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdMcpServerRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['mcp-server'].rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdMcpServerRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>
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
              ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectIdMcpServerRotateMutationOptions<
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

export function getV1McpServerQueryKey() {
  return ['v1', '/v1/mcp-server'] as const
}

export function getV1McpServerQueryOptions(
  options?: Parameters<(typeof client.v1)['mcp-server']['get']>[0],
) {
  return {
    queryKey: getV1McpServerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['mcp-server'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1McpServer<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1McpServerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['mcp-server']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1McpServerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['mcp-server'].get({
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

export function getPostV1McpServerMutationKey() {
  return ['v1', '/v1/mcp-server', 'POST'] as const
}

export function getPostV1McpServerMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['mcp-server']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['mcp-server']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['mcp-server']['post']>[0]
      options?: Parameters<(typeof client.v1)['mcp-server']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1McpServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['mcp-server'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1McpServer<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['mcp-server']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['mcp-server']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['mcp-server']['post']>[0]
            options?: Parameters<(typeof client.v1)['mcp-server']['post']>[1]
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
  const mutationDefaults = getPostV1McpServerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1McpServerRotateMutationKey() {
  return ['v1', '/v1/mcp-server/rotate', 'POST'] as const
}

export function getPostV1McpServerRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['mcp-server']['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['mcp-server']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[0]
      options?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1McpServerRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['mcp-server'].rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1McpServerRotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['mcp-server']['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['mcp-server']['rotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[0]
            options?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[1]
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
  const mutationDefaults = getPostV1McpServerRotateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1McpOauthApproveMutationKey() {
  return ['v1', '/v1/mcp-oauth/approve', 'POST'] as const
}

export function getPostV1McpOauthApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['mcp-oauth']['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['mcp-oauth']['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[0]
      options?: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1McpOauthApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['mcp-oauth'].approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1McpOauthApprove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['mcp-oauth']['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['mcp-oauth']['approve']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[0]
            options?: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[1]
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
  const mutationDefaults = getPostV1McpOauthApproveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectIdAgentToolsMcpValidateMutationKey() {
  return ['v1', '/v1/projects/{projectId}/agent-tools/mcp/validate', 'POST'] as const
}

export function getPostV1ProjectsProjectIdAgentToolsMcpValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdAgentToolsMcpValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['agent-tools'].mcp.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdAgentToolsMcpValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']>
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectIdAgentToolsMcpValidateMutationOptions<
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

export function getV1UsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
) {
  return ['v1', '/v1/users/{id}', toValue(params)] as const
}

export function getV1UsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1UsersIdMutationKey() {
  return ['v1', '/v1/users/{id}', 'POST'] as const
}

export function getPostV1UsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.users>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.users>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['post']>[1]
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
  const mutationDefaults = getPostV1UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1UsersIdMutationKey() {
  return ['v1', '/v1/users/{id}', 'DELETE'] as const
}

export function getDeleteV1UsersIdMutationOptions<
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
    mutationKey: getDeleteV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersId<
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
  const mutationDefaults = getDeleteV1UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UserInvitationsQueryKey(
  options: Parameters<(typeof client.v1)['user-invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/user-invitations', keyArgs] as const
}

export function getV1UserInvitationsQueryOptions(
  options: Parameters<(typeof client.v1)['user-invitations']['get']>[0],
) {
  return {
    queryKey: getV1UserInvitationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['user-invitations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1UserInvitations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['user-invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UserInvitationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['user-invitations'].get({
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

export function getPostV1UserInvitationsMutationKey() {
  return ['v1', '/v1/user-invitations', 'POST'] as const
}

export function getPostV1UserInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['user-invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['user-invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['user-invitations']['post']>[0]
      options?: Parameters<(typeof client.v1)['user-invitations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UserInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['user-invitations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UserInvitations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['user-invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['user-invitations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['user-invitations']['post']>[0]
            options?: Parameters<(typeof client.v1)['user-invitations']['post']>[1]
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
  const mutationDefaults = getPostV1UserInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1UserInvitationsIdMutationKey() {
  return ['v1', '/v1/user-invitations/{id}', 'DELETE'] as const
}

export function getDeleteV1UserInvitationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['user-invitations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['user-invitations']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['user-invitations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UserInvitationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['user-invitations'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UserInvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['user-invitations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['user-invitations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['user-invitations']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1UserInvitationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1WorkerMachinesQueueMetricsQueryKey() {
  return ['v1', '/v1/worker-machines/queue-metrics'] as const
}

export function getV1WorkerMachinesQueueMetricsQueryOptions(
  options?: Parameters<(typeof client.v1)['worker-machines']['queue-metrics']['get']>[0],
) {
  return {
    queryKey: getV1WorkerMachinesQueueMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['worker-machines']['queue-metrics'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1WorkerMachinesQueueMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkerMachinesQueueMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['worker-machines']['queue-metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WorkerMachinesQueueMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['worker-machines']['queue-metrics'].get({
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

export function getV1TablesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
) {
  return ['v1', '/v1/tables/{id}', toValue(params)] as const
}

export function getV1TablesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.tables>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TablesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .tables(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TablesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TablesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TablesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .tables(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TablesIdMutationKey() {
  return ['v1', '/v1/tables/{id}', 'POST'] as const
}

export function getPostV1TablesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tables>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tables>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tables>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tables>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TablesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tables(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TablesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tables>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.tables>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tables>['post']>[1]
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
  const mutationDefaults = getPostV1TablesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TablesIdMutationKey() {
  return ['v1', '/v1/tables/{id}', 'DELETE'] as const
}

export function getDeleteV1TablesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tables>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TablesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tables(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TablesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[1]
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
  const mutationDefaults = getDeleteV1TablesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TablesQueryKey(options: Parameters<typeof client.v1.tables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tables', keyArgs] as const
}

export function getV1TablesQueryOptions(options: Parameters<typeof client.v1.tables.get>[0]) {
  return {
    queryKey: getV1TablesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.tables.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Tables<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tables.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tables.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.tables.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.tables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TablesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.tables.get({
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

export function getV1TablesIdTemplateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
) {
  return ['v1', '/v1/tables/{id}/template', toValue(params)] as const
}

export function getV1TablesIdTemplateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.tables>['template']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TablesIdTemplateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .tables(toValue(params))
        .template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TablesIdTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TablesIdTemplateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tables>['template']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TablesIdTemplateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .tables(toValue(params))
          .template.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TablesCountQueryKey(
  options: Parameters<typeof client.v1.tables.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tables/count', keyArgs] as const
}

export function getV1TablesCountQueryOptions(
  options: Parameters<typeof client.v1.tables.count.get>[0],
) {
  return {
    queryKey: getV1TablesCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.tables.count.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TablesCount<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tables.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tables.count.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tables.count.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.tables.count.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TablesCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.tables.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TablesCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.tables.count.get({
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

export function getV1TablesIdExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
) {
  return ['v1', '/v1/tables/{id}/export', toValue(params)] as const
}

export function getV1TablesIdExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.tables>['export']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TablesIdExportQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .tables(toValue(params))
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TablesIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TablesIdExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tables>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TablesIdExportQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .tables(toValue(params))
          .export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TablesIdWebhooksMutationKey() {
  return ['v1', '/v1/tables/{id}/webhooks', 'POST'] as const
}

export function getPostV1TablesIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TablesIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tables(toValue(params)).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TablesIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[1]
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
  const mutationDefaults = getPostV1TablesIdWebhooksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TablesIdWebhooksWebhookIdMutationKey() {
  return ['v1', '/v1/tables/{id}/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteV1TablesIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.tables>['webhooks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TablesIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tables(toValue(params))
        .webhooks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TablesIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.tables>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']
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
  const mutationDefaults = getDeleteV1TablesIdWebhooksWebhookIdMutationOptions<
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

export function getPostV1TablesIdClearMutationKey() {
  return ['v1', '/v1/tables/{id}/clear', 'POST'] as const
}

export function getPostV1TablesIdClearMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tables>['clear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TablesIdClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tables(toValue(params)).clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TablesIdClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tables>['clear']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[1]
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
  const mutationDefaults = getPostV1TablesIdClearMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RecordsIdMutationKey() {
  return ['v1', '/v1/records/{id}', 'POST'] as const
}

export function getPostV1RecordsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.records>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.records>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.records>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.records>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.records>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RecordsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.records(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RecordsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.records>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.records>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.records>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.records>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.records>['post']>[1]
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
  const mutationDefaults = getPostV1RecordsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RecordsQueryKey(options: Parameters<typeof client.v1.records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/records', keyArgs] as const
}

export function getV1RecordsQueryOptions(options: Parameters<typeof client.v1.records.get>[0]) {
  return {
    queryKey: getV1RecordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.records.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Records<
  TData = Extract<Awaited<ReturnType<typeof client.v1.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.records.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.records.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.records.get>>, { error: null }>['data'],
          ReturnType<typeof getV1RecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1RecordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.records.get({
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

export function getDeleteV1RecordsMutationKey() {
  return ['v1', '/v1/records', 'DELETE'] as const
}

export function getDeleteV1RecordsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.records.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.records.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.records.delete>[0]
      options?: Parameters<typeof client.v1.records.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.records.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Records<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.records.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.records.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.records.delete>[0]
            options?: Parameters<typeof client.v1.records.delete>[1]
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
  const mutationDefaults = getDeleteV1RecordsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1KnowledgeBaseFilesQueryKey(
  options: Parameters<(typeof client.v1)['knowledge-base']['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/knowledge-base/files', keyArgs] as const
}

export function getV1KnowledgeBaseFilesQueryOptions(
  options: Parameters<(typeof client.v1)['knowledge-base']['files']['get']>[0],
) {
  return {
    queryKey: getV1KnowledgeBaseFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['knowledge-base'].files.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1KnowledgeBaseFiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1KnowledgeBaseFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['knowledge-base']['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1KnowledgeBaseFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['knowledge-base'].files.get({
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

export function getPostV1KnowledgeBaseFilesMutationKey() {
  return ['v1', '/v1/knowledge-base/files', 'POST'] as const
}

export function getPostV1KnowledgeBaseFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[0]
      options?: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1KnowledgeBaseFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['knowledge-base'].files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1KnowledgeBaseFiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[0]
            options?: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[1]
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
  const mutationDefaults = getPostV1KnowledgeBaseFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1KnowledgeBaseFilesUploadMutationKey() {
  return ['v1', '/v1/knowledge-base/files/upload', 'POST'] as const
}

export function getPostV1KnowledgeBaseFilesUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[0]
      options: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1KnowledgeBaseFilesUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['knowledge-base'].files.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1KnowledgeBaseFilesUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[0]
            options: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[1]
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
  const mutationDefaults = getPostV1KnowledgeBaseFilesUploadMutationOptions<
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

export function getDeleteV1KnowledgeBaseFilesIdMutationKey() {
  return ['v1', '/v1/knowledge-base/files/{id}', 'DELETE'] as const
}

export function getDeleteV1KnowledgeBaseFilesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1KnowledgeBaseFilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['knowledge-base']
        .files(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1KnowledgeBaseFilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']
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
  const mutationDefaults = getDeleteV1KnowledgeBaseFilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1KnowledgeBaseFilesIdChunksCountQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>,
) {
  return ['v1', '/v1/knowledge-base/files/{id}/chunks/count', toValue(params)] as const
}

export function getV1KnowledgeBaseFilesIdChunksCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1KnowledgeBaseFilesIdChunksCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['knowledge-base']
        .files(toValue(params))
        .chunks.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1KnowledgeBaseFilesIdChunksCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1KnowledgeBaseFilesIdChunksCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1KnowledgeBaseFilesIdChunksCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['knowledge-base']
          .files(toValue(params))
          .chunks.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1KnowledgeBaseFilesIdExtractChunksMutationKey() {
  return ['v1', '/v1/knowledge-base/files/{id}/extract-chunks', 'POST'] as const
}

export function getPostV1KnowledgeBaseFilesIdExtractChunksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1KnowledgeBaseFilesIdExtractChunksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['knowledge-base']
        .files(toValue(params))
        ['extract-chunks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1KnowledgeBaseFilesIdExtractChunks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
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
  const mutationDefaults = getPostV1KnowledgeBaseFilesIdExtractChunksMutationOptions<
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

export function getPostV1KnowledgeBaseFilesIdStoreChunksMutationKey() {
  return ['v1', '/v1/knowledge-base/files/{id}/store-chunks', 'POST'] as const
}

export function getPostV1KnowledgeBaseFilesIdStoreChunksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1KnowledgeBaseFilesIdStoreChunksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['knowledge-base']
        .files(toValue(params))
        ['store-chunks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1KnowledgeBaseFilesIdStoreChunks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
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
  const mutationDefaults = getPostV1KnowledgeBaseFilesIdStoreChunksMutationOptions<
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

export function getV1KnowledgeBaseFilesIdChunksQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/knowledge-base/files/{id}/chunks', toValue(params), keyArgs] as const
}

export function getV1KnowledgeBaseFilesIdChunksQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1KnowledgeBaseFilesIdChunksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['knowledge-base']
        .files(toValue(params))
        .chunks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1KnowledgeBaseFilesIdChunks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['knowledge-base']['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1KnowledgeBaseFilesIdChunksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1KnowledgeBaseFilesIdChunksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['knowledge-base']
          .files(toValue(params))
          .chunks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1KnowledgeBaseFilesSearchMutationKey() {
  return ['v1', '/v1/knowledge-base/files/search', 'POST'] as const
}

export function getPostV1KnowledgeBaseFilesSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[0]
      options?: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1KnowledgeBaseFilesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['knowledge-base'].files.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1KnowledgeBaseFilesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[0]
            options?: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[1]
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
  const mutationDefaults = getPostV1KnowledgeBaseFilesSearchMutationOptions<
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

export function getV1TemplatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
) {
  return ['v1', '/v1/templates/{id}', toValue(params)] as const
}

export function getV1TemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TemplatesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TemplatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TemplatesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TemplatesIdMutationKey() {
  return ['v1', '/v1/templates/{id}', 'POST'] as const
}

export function getPostV1TemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.templates>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['post']>[1]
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
  const mutationDefaults = getPostV1TemplatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TemplatesIdMutationKey() {
  return ['v1', '/v1/templates/{id}', 'DELETE'] as const
}

export function getDeleteV1TemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['delete']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[1]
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
  const mutationDefaults = getDeleteV1TemplatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TemplatesCategoriesQueryKey() {
  return ['v1', '/v1/templates/categories'] as const
}

export function getV1TemplatesCategoriesQueryOptions(
  options?: Parameters<typeof client.v1.templates.categories.get>[0],
) {
  return {
    queryKey: getV1TemplatesCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.templates.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TemplatesCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.templates.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.templates.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.templates.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TemplatesCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.templates.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TemplatesCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.templates.categories.get({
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

export function getPostV1TemplatesMutationKey() {
  return ['v1', '/v1/templates', 'POST'] as const
}

export function getPostV1TemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.templates.post>[0]
      options?: Parameters<typeof client.v1.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.templates.post>[0]
            options?: Parameters<typeof client.v1.templates.post>[1]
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
  const mutationDefaults = getPostV1TemplatesMutationOptions<TError, TOnMutateResult>()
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

export function getPostV1ProjectsIdMutationKey() {
  return ['v1', '/v1/projects/{id}', 'POST'] as const
}

export function getPostV1ProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['post']>[1]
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
  const mutationDefaults = getPostV1ProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsIdMutationKey() {
  return ['v1', '/v1/projects/{id}', 'DELETE'] as const
}

export function getDeleteV1ProjectsIdMutationOptions<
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
    mutationKey: getDeleteV1ProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsId<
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
  const mutationDefaults = getDeleteV1ProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectMembersQueryKey(
  options: Parameters<(typeof client.v1)['project-members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/project-members', keyArgs] as const
}

export function getV1ProjectMembersQueryOptions(
  options: Parameters<(typeof client.v1)['project-members']['get']>[0],
) {
  return {
    queryKey: getV1ProjectMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['project-members'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['project-members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ProjectMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['project-members'].get({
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

export function getDeleteV1ProjectMembersIdMutationKey() {
  return ['v1', '/v1/project-members/{id}', 'DELETE'] as const
}

export function getDeleteV1ProjectMembersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['project-members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['project-members']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['project-members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectMembersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['project-members'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectMembersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['project-members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['project-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['project-members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ProjectMembersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1PiecesMutationKey() {
  return ['v1', '/v1/pieces', 'POST'] as const
}

export function getPostV1PiecesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pieces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.pieces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.pieces.post>[0]
      options?: Parameters<typeof client.v1.pieces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PiecesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.pieces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Pieces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pieces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.pieces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.pieces.post>[0]
            options?: Parameters<typeof client.v1.pieces.post>[1]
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
  const mutationDefaults = getPostV1PiecesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1GitReposMutationKey() {
  return ['v1', '/v1/git-repos', 'POST'] as const
}

export function getPostV1GitReposMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['git-repos']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['git-repos']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['git-repos']['post']>[0]
      options?: Parameters<(typeof client.v1)['git-repos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GitReposMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['git-repos'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1GitRepos<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['git-repos']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['git-repos']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['git-repos']['post']>[0]
            options?: Parameters<(typeof client.v1)['git-repos']['post']>[1]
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
  const mutationDefaults = getPostV1GitReposMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EventDestinationsQueryKey(
  options?: Parameters<(typeof client.v1)['event-destinations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/event-destinations', keyArgs] as const
}

export function getV1EventDestinationsQueryOptions(
  options?: Parameters<(typeof client.v1)['event-destinations']['get']>[0],
) {
  return {
    queryKey: getV1EventDestinationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['event-destinations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventDestinations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventDestinationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['event-destinations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EventDestinationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['event-destinations'].get({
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

export function getV1ProjectRolesIdProjectMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['project-roles']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/project-roles/{id}/project-members', toValue(params), keyArgs] as const
}

export function getV1ProjectRolesIdProjectMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['project-roles']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1ProjectRolesIdProjectMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['project-roles'](toValue(params))[
        'project-members'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectRolesIdProjectMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['project-roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectRolesIdProjectMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectRolesIdProjectMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['project-roles'](toValue(params))[
          'project-members'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectReleasesMutationKey() {
  return ['v1', '/v1/project-releases', 'POST'] as const
}

export function getPostV1ProjectReleasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['project-releases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['project-releases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['project-releases']['post']>[0]
      options?: Parameters<(typeof client.v1)['project-releases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectReleasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['project-releases'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectReleases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['project-releases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['project-releases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['project-releases']['post']>[0]
            options?: Parameters<(typeof client.v1)['project-releases']['post']>[1]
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
  const mutationDefaults = getPostV1ProjectReleasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1GlobalConnectionsQueryKey(
  options?: Parameters<(typeof client.v1)['global-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/global-connections', keyArgs] as const
}

export function getV1GlobalConnectionsQueryOptions(
  options?: Parameters<(typeof client.v1)['global-connections']['get']>[0],
) {
  return {
    queryKey: getV1GlobalConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['global-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1GlobalConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1GlobalConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['global-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1GlobalConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['global-connections'].get({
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

export function getPostV1GlobalConnectionsMutationKey() {
  return ['v1', '/v1/global-connections', 'POST'] as const
}

export function getPostV1GlobalConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['global-connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['global-connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['global-connections']['post']>[0]
      options?: Parameters<(typeof client.v1)['global-connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GlobalConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['global-connections'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1GlobalConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['global-connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['global-connections']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['global-connections']['post']>[0]
            options?: Parameters<(typeof client.v1)['global-connections']['post']>[1]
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
  const mutationDefaults = getPostV1GlobalConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1GlobalConnectionsIdMutationKey() {
  return ['v1', '/v1/global-connections/{id}', 'POST'] as const
}

export function getPostV1GlobalConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['global-connections']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GlobalConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['global-connections'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1GlobalConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['global-connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[1]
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
  const mutationDefaults = getPostV1GlobalConnectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1GlobalConnectionsIdMutationKey() {
  return ['v1', '/v1/global-connections/{id}', 'DELETE'] as const
}

export function getDeleteV1GlobalConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['global-connections']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1GlobalConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['global-connections'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1GlobalConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['global-connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1GlobalConnectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1EmbedSubdomainAllowedEmbedOriginsMutationKey() {
  return ['v1', '/v1/embed-subdomain/allowed-embed-origins', 'POST'] as const
}

export function getPostV1EmbedSubdomainAllowedEmbedOriginsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>[0]
      options?: Parameters<
        (typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmbedSubdomainAllowedEmbedOriginsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['embed-subdomain']['allowed-embed-origins'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmbedSubdomainAllowedEmbedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>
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
              ReturnType<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']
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
  const mutationDefaults = getPostV1EmbedSubdomainAllowedEmbedOriginsMutationOptions<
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

export function getV1AgentsConversationsQueryKey(
  options?: Parameters<typeof client.v1.agents.conversations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents/conversations', keyArgs] as const
}

export function getV1AgentsConversationsQueryOptions(
  options?: Parameters<typeof client.v1.agents.conversations.get>[0],
) {
  return {
    queryKey: getV1AgentsConversationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.agents.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AgentsConversations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.agents.conversations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.agents.conversations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.agents.conversations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AgentsConversationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.agents.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AgentsConversationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.agents.conversations.get({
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

export function getPostV1AgentsConversationsMutationKey() {
  return ['v1', '/v1/agents/conversations', 'POST'] as const
}

export function getPostV1AgentsConversationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.conversations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.agents.conversations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.agents.conversations.post>[0]
      options?: Parameters<typeof client.v1.agents.conversations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentsConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents.conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentsConversations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.conversations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.agents.conversations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.agents.conversations.post>[0]
            options?: Parameters<typeof client.v1.agents.conversations.post>[1]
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
  const mutationDefaults = getPostV1AgentsConversationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AgentsConversationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>,
) {
  return ['v1', '/v1/agents/conversations/{id}', toValue(params)] as const
}

export function getV1AgentsConversationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AgentsConversationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.agents
        .conversations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AgentsConversationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AgentsConversationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AgentsConversationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.agents
          .conversations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AgentsConversationsIdMutationKey() {
  return ['v1', '/v1/agents/conversations/{id}', 'POST'] as const
}

export function getPostV1AgentsConversationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentsConversationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents
        .conversations(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentsConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[1]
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
  const mutationDefaults = getPostV1AgentsConversationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1AgentsConversationsIdMutationKey() {
  return ['v1', '/v1/agents/conversations/{id}', 'DELETE'] as const
}

export function getDeleteV1AgentsConversationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AgentsConversationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents
        .conversations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AgentsConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AgentsConversationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AgentsConversationsIdMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>,
) {
  return ['v1', '/v1/agents/conversations/{id}/messages', toValue(params)] as const
}

export function getV1AgentsConversationsIdMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AgentsConversationsIdMessagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.agents
        .conversations(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AgentsConversationsIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AgentsConversationsIdMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AgentsConversationsIdMessagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.agents
          .conversations(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AgentsConversationsIdMessagesMutationKey() {
  return ['v1', '/v1/agents/conversations/{id}/messages', 'POST'] as const
}

export function getPostV1AgentsConversationsIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentsConversationsIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents
        .conversations(toValue(params))
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentsConversationsIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.agents.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.agents.conversations>['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.agents.conversations>['messages']['post']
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
  const mutationDefaults = getPostV1AgentsConversationsIdMessagesMutationOptions<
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

export function getPostV1AgentsToolApprovalsGateIdMutationKey() {
  return ['v1', '/v1/agents/tool-approvals/{gateId}', 'POST'] as const
}

export function getPostV1AgentsToolApprovalsGateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.agents)['tool-approvals']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentsToolApprovalsGateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents['tool-approvals'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentsToolApprovalsGateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.agents)['tool-approvals']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[1]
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
  const mutationDefaults = getPostV1AgentsToolApprovalsGateIdMutationOptions<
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

export function getPostV1PlatformConfigurationsMutationKey() {
  return ['v1', '/v1/platform-configurations', 'POST'] as const
}

export function getPostV1PlatformConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-configurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['platform-configurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['platform-configurations']['post']>[0]
      options?: Parameters<(typeof client.v1)['platform-configurations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PlatformConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['platform-configurations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PlatformConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-configurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['platform-configurations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['platform-configurations']['post']>[0]
            options?: Parameters<(typeof client.v1)['platform-configurations']['post']>[1]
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
  const mutationDefaults = getPostV1PlatformConfigurationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AiProvidersConfigsQueryKey() {
  return ['v1', '/v1/ai-providers/configs'] as const
}

export function getV1AiProvidersConfigsQueryOptions(
  options?: Parameters<(typeof client.v1)['ai-providers']['configs']['get']>[0],
) {
  return {
    queryKey: getV1AiProvidersConfigsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['ai-providers'].configs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AiProvidersConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AiProvidersConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['ai-providers']['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AiProvidersConfigsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['ai-providers'].configs.get({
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

export function getV1AiProvidersConfigsIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']['configs']>[0]>,
) {
  return ['v1', '/v1/ai-providers/configs/{id}/models', toValue(params)] as const
}

export function getV1AiProvidersConfigsIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']['configs']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AiProvidersConfigsIdModelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['ai-providers']
        .configs(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AiProvidersConfigsIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']['configs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AiProvidersConfigsIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AiProvidersConfigsIdModelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['ai-providers']
          .configs(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AiProvidersConfigsIdSuggestedModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']['configs']>[0]>,
) {
  return ['v1', '/v1/ai-providers/configs/{id}/suggested-models', toValue(params)] as const
}

export function getV1AiProvidersConfigsIdSuggestedModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']['configs']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AiProvidersConfigsIdSuggestedModelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['ai-providers']
        .configs(toValue(params))
        ['suggested-models'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AiProvidersConfigsIdSuggestedModels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']['configs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AiProvidersConfigsIdSuggestedModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AiProvidersConfigsIdSuggestedModelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['ai-providers']
          .configs(toValue(params))
          ['suggested-models'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AiProvidersModelOptionsPlatformQueryKey(
  options: Parameters<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ai-providers/model-options/platform', keyArgs] as const
}

export function getV1AiProvidersModelOptionsPlatformQueryOptions(
  options: Parameters<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>[0],
) {
  return {
    queryKey: getV1AiProvidersModelOptionsPlatformQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['ai-providers']['model-options'].platform.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AiProvidersModelOptionsPlatform<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AiProvidersModelOptionsPlatformQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AiProvidersModelOptionsPlatformQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['ai-providers']['model-options'].platform.get({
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

export function getPostV1AiProvidersMutationKey() {
  return ['v1', '/v1/ai-providers', 'POST'] as const
}

export function getPostV1AiProvidersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['ai-providers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-providers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['ai-providers']['post']>[0]
      options?: Parameters<(typeof client.v1)['ai-providers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AiProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['ai-providers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AiProviders<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['ai-providers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-providers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['ai-providers']['post']>[0]
            options?: Parameters<(typeof client.v1)['ai-providers']['post']>[1]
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
  const mutationDefaults = getPostV1AiProvidersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AiProvidersIdRecheckMutationKey() {
  return ['v1', '/v1/ai-providers/{id}/recheck', 'POST'] as const
}

export function getPostV1AiProvidersIdRecheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AiProvidersIdRecheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['ai-providers'](toValue(params)).recheck.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AiProvidersIdRecheck<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']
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
  const mutationDefaults = getPostV1AiProvidersIdRecheckMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1AiProvidersIdMutationKey() {
  return ['v1', '/v1/ai-providers/{id}', 'POST'] as const
}

export function getPostV1AiProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AiProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['ai-providers'](toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AiProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[1]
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
  const mutationDefaults = getPostV1AiProvidersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AiProvidersIdMutationKey() {
  return ['v1', '/v1/ai-providers/{id}', 'DELETE'] as const
}

export function getDeleteV1AiProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AiProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['ai-providers'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AiProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-providers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AiProvidersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PlatformModelTiersAdminQueryKey() {
  return ['v1', '/v1/platform-model-tiers/admin'] as const
}

export function getV1PlatformModelTiersAdminQueryOptions(
  options?: Parameters<(typeof client.v1)['platform-model-tiers']['admin']['get']>[0],
) {
  return {
    queryKey: getV1PlatformModelTiersAdminQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['platform-model-tiers'].admin.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1PlatformModelTiersAdmin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PlatformModelTiersAdminQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['platform-model-tiers']['admin']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PlatformModelTiersAdminQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['platform-model-tiers'].admin.get({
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

export function getPostV1PlatformModelTiersMutationKey() {
  return ['v1', '/v1/platform-model-tiers', 'POST'] as const
}

export function getPostV1PlatformModelTiersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[0]
      options?: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PlatformModelTiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['platform-model-tiers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PlatformModelTiers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[0]
            options?: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[1]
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
  const mutationDefaults = getPostV1PlatformModelTiersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PlatformModelTiersReorderMutationKey() {
  return ['v1', '/v1/platform-model-tiers/reorder', 'POST'] as const
}

export function getPostV1PlatformModelTiersReorderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['reorder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['reorder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[0]
      options?: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PlatformModelTiersReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['platform-model-tiers'].reorder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PlatformModelTiersReorder<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['reorder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['reorder']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[0]
            options?: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[1]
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
  const mutationDefaults = getPostV1PlatformModelTiersReorderMutationOptions<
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

export function getPostV1PlatformModelTiersIdMutationKey() {
  return ['v1', '/v1/platform-model-tiers/{id}', 'POST'] as const
}

export function getPostV1PlatformModelTiersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['platform-model-tiers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PlatformModelTiersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['platform-model-tiers'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PlatformModelTiersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['platform-model-tiers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[1]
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
  const mutationDefaults = getPostV1PlatformModelTiersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1PlatformModelTiersIdMutationKey() {
  return ['v1', '/v1/platform-model-tiers/{id}', 'DELETE'] as const
}

export function getDeleteV1PlatformModelTiersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['platform-model-tiers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PlatformModelTiersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['platform-model-tiers'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PlatformModelTiersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['platform-model-tiers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']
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
  const mutationDefaults = getDeleteV1PlatformModelTiersIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AiToolsQueryKey() {
  return ['v1', '/v1/ai-tools'] as const
}

export function getV1AiToolsQueryOptions(
  options?: Parameters<(typeof client.v1)['ai-tools']['get']>[0],
) {
  return {
    queryKey: getV1AiToolsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['ai-tools'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AiTools<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AiToolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['ai-tools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AiToolsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['ai-tools'].get({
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

export function getPostV1AiToolsMutationKey() {
  return ['v1', '/v1/ai-tools', 'POST'] as const
}

export function getPostV1AiToolsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['ai-tools']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['ai-tools']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['ai-tools']['post']>[0]
      options?: Parameters<(typeof client.v1)['ai-tools']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AiToolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['ai-tools'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AiTools<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['ai-tools']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-tools']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['ai-tools']['post']>[0]
            options?: Parameters<(typeof client.v1)['ai-tools']['post']>[1]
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
  const mutationDefaults = getPostV1AiToolsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AiToolsIdMutationKey() {
  return ['v1', '/v1/ai-tools/{id}', 'POST'] as const
}

export function getPostV1AiToolsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-tools']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AiToolsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['ai-tools'](toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AiToolsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-tools']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[1]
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
  const mutationDefaults = getPostV1AiToolsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AiToolsIdMutationKey() {
  return ['v1', '/v1/ai-tools/{id}', 'DELETE'] as const
}

export function getDeleteV1AiToolsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-tools']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AiToolsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['ai-tools'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AiToolsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-tools']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AiToolsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AiUsageOverviewQueryKey(
  options: Parameters<(typeof client.v1)['ai-usage']['overview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ai-usage/overview', keyArgs] as const
}

export function getV1AiUsageOverviewQueryOptions(
  options: Parameters<(typeof client.v1)['ai-usage']['overview']['get']>[0],
) {
  return {
    queryKey: getV1AiUsageOverviewQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['ai-usage'].overview.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AiUsageOverview<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AiUsageOverviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['ai-usage']['overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AiUsageOverviewQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['ai-usage'].overview.get({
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

export function getV1AiUsageItemsQueryKey(
  options: Parameters<(typeof client.v1)['ai-usage']['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ai-usage/items', keyArgs] as const
}

export function getV1AiUsageItemsQueryOptions(
  options: Parameters<(typeof client.v1)['ai-usage']['items']['get']>[0],
) {
  return {
    queryKey: getV1AiUsageItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['ai-usage'].items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AiUsageItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AiUsageItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['ai-usage']['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AiUsageItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['ai-usage'].items.get({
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

export function getV1AiUsageItemsDimensionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-usage']['items']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['ai-usage']['items']>>[0]>,
  options: Parameters<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/ai-usage/items/{dimension}/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1AiUsageItemsDimensionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-usage']['items']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['ai-usage']['items']>>[0]>,
  options: Parameters<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AiUsageItemsDimensionIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['ai-usage']
        .items(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AiUsageItemsDimensionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['ai-usage']['items']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['ai-usage']['items']>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AiUsageItemsDimensionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AiUsageItemsDimensionIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['ai-usage']
          .items(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
