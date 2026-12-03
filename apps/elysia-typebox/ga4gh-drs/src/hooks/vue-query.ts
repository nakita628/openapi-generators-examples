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

export function getObjectsKey() {
  return ['objects'] as const
}

export function getServiceInfoKey() {
  return ['service-info'] as const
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

export function getObjectsObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
) {
  return ['objects', '/objects/{object_id}', toValue(params)] as const
}

export function getObjectsObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options?: Parameters<ReturnType<typeof client.objects>['get']>[0],
) {
  return {
    queryKey: computed(() => getObjectsObjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .objects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useObjectsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getObjectsObjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.objects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getObjectsObjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .objects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostObjectsObjectIdMutationKey() {
  return ['objects', '/objects/{object_id}', 'POST'] as const
}

export function getPostObjectsObjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.objects>['post']>[0]
      options?: Parameters<ReturnType<typeof client.objects>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostObjectsObjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.objects>['post']>[0]
            options?: Parameters<ReturnType<typeof client.objects>['post']>[1]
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
  const mutationDefaults = getPostObjectsObjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsObjectsObjectIdMutationKey() {
  return ['objects', '/objects/{object_id}', 'OPTIONS'] as const
}

export function getOptionsObjectsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.objects>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsObjectsObjectIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.objects(toValue(params)).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsObjectsObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.objects>['options']>[0] },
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
  const mutationDefaults = getOptionsObjectsObjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostObjectsMutationKey() {
  return ['objects', '/objects', 'POST'] as const
}

export function getPostObjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.objects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.objects.post>[0]
      options?: Parameters<typeof client.objects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.objects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.objects.post>[0]
            options?: Parameters<typeof client.objects.post>[1]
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
  const mutationDefaults = getPostObjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsObjectsMutationKey() {
  return ['objects', '/objects', 'OPTIONS'] as const
}

export function getOptionsObjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.objects.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.objects.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsObjectsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.objects.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.objects.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.objects.options>[0] },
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
  const mutationDefaults = getOptionsObjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getObjectsObjectIdAccessAccessIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.objects>['access']>[0]>,
) {
  return [
    'objects',
    '/objects/{object_id}/access/{access_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getObjectsObjectIdAccessAccessIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.objects>['access']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['get']>[0],
) {
  return {
    queryKey: computed(() => getObjectsObjectIdAccessAccessIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .objects(toValue(params))
        .access(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useObjectsObjectIdAccessAccessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.objects>['access']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getObjectsObjectIdAccessAccessIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getObjectsObjectIdAccessAccessIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .objects(toValue(params))
          .access(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostObjectsObjectIdAccessAccessIdMutationKey() {
  return ['objects', '/objects/{object_id}/access/{access_id}', 'POST'] as const
}

export function getPostObjectsObjectIdAccessAccessIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.objects>['access']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsObjectIdAccessAccessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .objects(toValue(params))
        .access(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostObjectsObjectIdAccessAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.objects>['access']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[1]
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
  const mutationDefaults = getPostObjectsObjectIdAccessAccessIdMutationOptions<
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

export function getPostObjectsAccessMutationKey() {
  return ['objects', '/objects/access', 'POST'] as const
}

export function getPostObjectsAccessMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.access.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.objects.access.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.objects.access.post>[0]
      options?: Parameters<typeof client.objects.access.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.access.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostObjectsAccess<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.access.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.objects.access.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.objects.access.post>[0]
            options?: Parameters<typeof client.objects.access.post>[1]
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
  const mutationDefaults = getPostObjectsAccessMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
