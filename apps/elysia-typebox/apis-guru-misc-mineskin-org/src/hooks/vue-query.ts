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

export function getGenerateKey() {
  return ['generate'] as const
}

export function getGetKey() {
  return ['get'] as const
}

export function getValidateKey() {
  return ['validate'] as const
}

export function getPostGenerateUploadMutationKey() {
  return ['generate', '/generate/upload', 'POST'] as const
}

export function getPostGenerateUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.generate.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.generate.upload.post>[0]
      options: Parameters<typeof client.generate.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.generate.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGenerateUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.generate.upload.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.generate.upload.post>[0]
            options: Parameters<typeof client.generate.upload.post>[1]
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
  const mutationDefaults = getPostGenerateUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGenerateUrlMutationKey() {
  return ['generate', '/generate/url', 'POST'] as const
}

export function getPostGenerateUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.generate.url.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.generate.url.post>[0]
      options: Parameters<typeof client.generate.url.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.generate.url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGenerateUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.generate.url.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.generate.url.post>[0]
            options: Parameters<typeof client.generate.url.post>[1]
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
  const mutationDefaults = getPostGenerateUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGenerateUserMutationKey() {
  return ['generate', '/generate/user', 'POST'] as const
}

export function getPostGenerateUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.generate.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.generate.user.post>[0]
      options: Parameters<typeof client.generate.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.generate.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGenerateUser<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.generate.user.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.generate.user.post>[0]
            options: Parameters<typeof client.generate.user.post>[1]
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
  const mutationDefaults = getPostGenerateUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetDelayQueryKey() {
  return ['get', '/get/delay'] as const
}

export function getGetDelayQueryOptions(options: Parameters<typeof client.get.delay.get>[0]) {
  return {
    queryKey: getGetDelayQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get.delay.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetDelay<
  TData = Extract<Awaited<ReturnType<typeof client.get.delay.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get.delay.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get.delay.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get.delay.get>>, { error: null }>['data'],
          ReturnType<typeof getGetDelayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.get.delay.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetDelayQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get.delay.get({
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

export function getGetIdIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.get.id>[0]>) {
  return ['get', '/get/id/{id}', toValue(params)] as const
}

export function getGetIdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.get.id>[0]>,
  options: Parameters<ReturnType<typeof client.get.id>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetIdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get
        .id(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGetIdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.get.id>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetIdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.get.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGetIdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get
          .id(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetListPageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.get.list>[0]>,
) {
  return ['get', '/get/list/{page}', toValue(params)] as const
}

export function getGetListPageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.get.list>[0]>,
  options: Parameters<ReturnType<typeof client.get.list>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetListPageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get
        .list(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGetListPage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.get.list>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetListPageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.get.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGetListPageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get
          .list(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetUuidUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.get.uuid>[0]>,
) {
  return ['get', '/get/uuid/{uuid}', toValue(params)] as const
}

export function getGetUuidUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.get.uuid>[0]>,
  options: Parameters<ReturnType<typeof client.get.uuid>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetUuidUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get
        .uuid(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGetUuidUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.get.uuid>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetUuidUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.get.uuid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGetUuidUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get
          .uuid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValidateNameNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.validate.name>[0]>,
) {
  return ['validate', '/validate/name/{name}', toValue(params)] as const
}

export function getValidateNameNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.validate.name>[0]>,
  options: Parameters<ReturnType<typeof client.validate.name>['get']>[0],
) {
  return {
    queryKey: computed(() => getValidateNameNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.validate
        .name(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useValidateNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.validate.name>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getValidateNameNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.validate.name>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getValidateNameNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.validate
          .name(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValidateUuidUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.validate.uuid>[0]>,
) {
  return ['validate', '/validate/uuid/{uuid}', toValue(params)] as const
}

export function getValidateUuidUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.validate.uuid>[0]>,
  options: Parameters<ReturnType<typeof client.validate.uuid>['get']>[0],
) {
  return {
    queryKey: computed(() => getValidateUuidUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.validate
        .uuid(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useValidateUuidUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.validate.uuid>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getValidateUuidUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.validate.uuid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getValidateUuidUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.validate
          .uuid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
