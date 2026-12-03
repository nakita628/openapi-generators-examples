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

export function getApiKey() {
  return ['api'] as const
}

export function getApiAuthorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: Parameters<ReturnType<typeof client.api.authors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/authors/{id}', toValue(params), keyArgs] as const
}

export function getApiAuthorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: Parameters<ReturnType<typeof client.api.authors>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAuthorsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .authors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.authors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAuthorsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .authors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiAuthorsIdMutationKey() {
  return ['api', '/api/authors/{id}', 'DELETE'] as const
}

export function getDeleteApiAuthorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.authors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAuthorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAuthorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.authors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['delete']>[1]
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
  const mutationDefaults = getDeleteApiAuthorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiAuthorsIdMutationKey() {
  return ['api', '/api/authors/{id}', 'PATCH'] as const
}

export function getPatchApiAuthorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.authors>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAuthorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAuthorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.authors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['patch']>[1]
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
  const mutationDefaults = getPatchApiAuthorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthorsIdImageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
) {
  return ['api', '/api/authors/{id}/image', toValue(params)] as const
}

export function getApiAuthorsIdImageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: Parameters<ReturnType<typeof client.api.authors>['image']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAuthorsIdImageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .authors(toValue(params))
        .image.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthorsIdImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthorsIdImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.authors>['image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAuthorsIdImageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .authors(toValue(params))
          .image.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiAuthorsIdImageMutationKey() {
  return ['api', '/api/authors/{id}/image', 'POST'] as const
}

export function getPostApiAuthorsIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthorsIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(toValue(params)).image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[1]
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
  const mutationDefaults = getPostApiAuthorsIdImageMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiAuthorsIdImageMutationKey() {
  return ['api', '/api/authors/{id}/image', 'DELETE'] as const
}

export function getDeleteApiAuthorsIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAuthorsIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(toValue(params)).image.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[1]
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
  const mutationDefaults = getDeleteApiAuthorsIdImageMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiAuthorsIdImageMutationKey() {
  return ['api', '/api/authors/{id}/image', 'PATCH'] as const
}

export function getPatchApiAuthorsIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAuthorsIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(toValue(params)).image.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[1]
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
  const mutationDefaults = getPatchApiAuthorsIdImageMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAuthorsIdMatchMutationKey() {
  return ['api', '/api/authors/{id}/match', 'POST'] as const
}

export function getPostApiAuthorsIdMatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthorsIdMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(toValue(params)).match.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthorsIdMatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.authors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[1]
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
  const mutationDefaults = getPostApiAuthorsIdMatchMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEmailsSettingsQueryKey() {
  return ['api', '/api/emails/settings'] as const
}

export function getApiEmailsSettingsQueryOptions(
  options?: Parameters<typeof client.api.emails.settings.get>[0],
) {
  return {
    queryKey: getApiEmailsSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.emails.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiEmailsSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.emails.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.emails.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.emails.settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEmailsSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.emails.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiEmailsSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.emails.settings.get({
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

export function getPatchApiEmailsSettingsMutationKey() {
  return ['api', '/api/emails/settings', 'PATCH'] as const
}

export function getPatchApiEmailsSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.emails.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.emails.settings.patch>[0]
      options?: Parameters<typeof client.api.emails.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiEmailsSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.emails.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiEmailsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.emails.settings.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.emails.settings.patch>[0]
            options?: Parameters<typeof client.api.emails.settings.patch>[1]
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
  const mutationDefaults = getPatchApiEmailsSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEmailsTestMutationKey() {
  return ['api', '/api/emails/test', 'POST'] as const
}

export function getPostApiEmailsTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.emails.test.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.emails.test.post>[0]
      options?: Parameters<typeof client.api.emails.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailsTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.emails.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmailsTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.emails.test.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.emails.test.post>[0]
            options?: Parameters<typeof client.api.emails.test.post>[1]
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
  const mutationDefaults = getPostApiEmailsTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEmailsEreaderDevicesMutationKey() {
  return ['api', '/api/emails/ereader-devices', 'POST'] as const
}

export function getPostApiEmailsEreaderDevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[0]
      options?: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailsEreaderDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.emails['ereader-devices'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmailsEreaderDevices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[0]
            options?: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[1]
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
  const mutationDefaults = getPostApiEmailsEreaderDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEmailsSendEbookToDeviceMutationKey() {
  return ['api', '/api/emails/send-ebook-to-device', 'POST'] as const
}

export function getPostApiEmailsSendEbookToDeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[0]
      options?: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailsSendEbookToDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.emails['send-ebook-to-device'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmailsSendEbookToDevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[0]
            options?: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[1]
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
  const mutationDefaults = getPostApiEmailsSendEbookToDeviceMutationOptions<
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

export function getApiLibrariesQueryKey() {
  return ['api', '/api/libraries'] as const
}

export function getApiLibrariesQueryOptions(
  options?: Parameters<typeof client.api.libraries.get>[0],
) {
  return {
    queryKey: getApiLibrariesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.libraries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLibraries<
  TData = Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLibrariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.libraries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLibrariesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.libraries.get({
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

export function getPostApiLibrariesMutationKey() {
  return ['api', '/api/libraries', 'POST'] as const
}

export function getPostApiLibrariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.libraries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.libraries.post>[0]
      options?: Parameters<typeof client.api.libraries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLibrariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.libraries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLibraries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.libraries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.libraries.post>[0]
            options?: Parameters<typeof client.api.libraries.post>[1]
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
  const mutationDefaults = getPostApiLibrariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLibrariesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.libraries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}', toValue(params), keyArgs] as const
}

export function getApiLibrariesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.libraries>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLibrariesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .libraries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLibrariesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLibrariesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.libraries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLibrariesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .libraries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiLibrariesIdMutationKey() {
  return ['api', '/api/libraries/{id}', 'DELETE'] as const
}

export function getDeleteApiLibrariesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLibrariesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.libraries(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[1]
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
  const mutationDefaults = getDeleteApiLibrariesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiLibrariesIdMutationKey() {
  return ['api', '/api/libraries/{id}', 'PATCH'] as const
}

export function getPatchApiLibrariesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.libraries>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.libraries>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLibrariesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.libraries(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.libraries>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.libraries>['patch']>[1]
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
  const mutationDefaults = getPatchApiLibrariesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLibrariesIdAuthorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
) {
  return ['api', '/api/libraries/{id}/authors', toValue(params)] as const
}

export function getApiLibrariesIdAuthorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.libraries>['authors']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLibrariesIdAuthorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .libraries(toValue(params))
        .authors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLibrariesIdAuthors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLibrariesIdAuthorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.libraries>['authors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLibrariesIdAuthorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .libraries(toValue(params))
          .authors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLibrariesIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.libraries>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}/items', toValue(params), keyArgs] as const
}

export function getApiLibrariesIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.libraries>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLibrariesIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .libraries(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLibrariesIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLibrariesIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.libraries>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLibrariesIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .libraries(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiLibrariesIdIssuesMutationKey() {
  return ['api', '/api/libraries/{id}/issues', 'DELETE'] as const
}

export function getDeleteApiLibrariesIdIssuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLibrariesIdIssuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .libraries(toValue(params))
        .issues.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLibrariesIdIssues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[1]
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
  const mutationDefaults = getDeleteApiLibrariesIdIssuesMutationOptions<TError, TOnMutateResult>(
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

export function getApiLibrariesIdSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.libraries>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}/series', toValue(params), keyArgs] as const
}

export function getApiLibrariesIdSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.libraries>['series']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLibrariesIdSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .libraries(toValue(params))
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLibrariesIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLibrariesIdSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.libraries>['series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLibrariesIdSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .libraries(toValue(params))
          .series.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLibrariesIdSeriesSeriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.libraries>['series']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/libraries/{id}/series/{seriesId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiLibrariesIdSeriesSeriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.libraries>['series']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLibrariesIdSeriesSeriesIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .libraries(toValue(params))
        .series(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLibrariesIdSeriesSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.libraries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.libraries>['series']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLibrariesIdSeriesSeriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiLibrariesIdSeriesSeriesIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .libraries(toValue(params))
          .series(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiNotificationsQueryKey() {
  return ['api', '/api/notifications'] as const
}

export function getApiNotificationsQueryOptions(
  options?: Parameters<typeof client.api.notifications.get>[0],
) {
  return {
    queryKey: getApiNotificationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.notifications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.notifications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNotificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNotificationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.notifications.get({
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

export function getPostApiNotificationsMutationKey() {
  return ['api', '/api/notifications', 'POST'] as const
}

export function getPostApiNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.notifications.post>[0]
      options?: Parameters<typeof client.api.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.notifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.notifications.post>[0]
            options?: Parameters<typeof client.api.notifications.post>[1]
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
  const mutationDefaults = getPostApiNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiNotificationsMutationKey() {
  return ['api', '/api/notifications', 'PATCH'] as const
}

export function getPatchApiNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.notifications.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.notifications.patch>[0]
      options?: Parameters<typeof client.api.notifications.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.notifications.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.notifications.patch>[0]
            options?: Parameters<typeof client.api.notifications.patch>[1]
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
  const mutationDefaults = getPatchApiNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiNotificationdataQueryKey() {
  return ['api', '/api/notificationdata'] as const
}

export function getApiNotificationdataQueryOptions(
  options?: Parameters<typeof client.api.notificationdata.get>[0],
) {
  return {
    queryKey: getApiNotificationdataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.notificationdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiNotificationdata<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.notificationdata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.notificationdata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.notificationdata.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.notificationdata.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNotificationdataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.notificationdata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNotificationdataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.notificationdata.get({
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

export function getApiNotificationsTestQueryKey(
  options?: Parameters<typeof client.api.notifications.test.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/notifications/test', keyArgs] as const
}

export function getApiNotificationsTestQueryOptions(
  options?: Parameters<typeof client.api.notifications.test.get>[0],
) {
  return {
    queryKey: getApiNotificationsTestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.notifications.test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiNotificationsTest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.notifications.test.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.test.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.notifications.test.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.notifications.test.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNotificationsTestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.notifications.test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNotificationsTestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.notifications.test.get({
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

export function getDeleteApiNotificationsIdMutationKey() {
  return ['api', '/api/notifications/{id}', 'DELETE'] as const
}

export function getDeleteApiNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.notifications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.notifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[1]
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
  const mutationDefaults = getDeleteApiNotificationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiNotificationsIdMutationKey() {
  return ['api', '/api/notifications/{id}', 'PATCH'] as const
}

export function getPatchApiNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.notifications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.notifications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.notifications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.notifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.notifications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.notifications>['patch']>[1]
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
  const mutationDefaults = getPatchApiNotificationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiNotificationsIdTestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.notifications>[0]>,
) {
  return ['api', '/api/notifications/{id}/test', toValue(params)] as const
}

export function getApiNotificationsIdTestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.notifications>[0]>,
  options?: Parameters<ReturnType<typeof client.api.notifications>['test']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiNotificationsIdTestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .notifications(toValue(params))
        .test.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiNotificationsIdTest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.notifications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNotificationsIdTestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.notifications>['test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNotificationsIdTestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .notifications(toValue(params))
          .test.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiPodcastsMutationKey() {
  return ['api', '/api/podcasts', 'POST'] as const
}

export function getPostApiPodcastsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.podcasts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.podcasts.post>[0]
      options?: Parameters<typeof client.api.podcasts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.podcasts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPodcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.podcasts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.podcasts.post>[0]
            options?: Parameters<typeof client.api.podcasts.post>[1]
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
  const mutationDefaults = getPostApiPodcastsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPodcastsFeedMutationKey() {
  return ['api', '/api/podcasts/feed', 'POST'] as const
}

export function getPostApiPodcastsFeedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.podcasts.feed.post>[0]
      options?: Parameters<typeof client.api.podcasts.feed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsFeedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.podcasts.feed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPodcastsFeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.podcasts.feed.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.podcasts.feed.post>[0]
            options?: Parameters<typeof client.api.podcasts.feed.post>[1]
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
  const mutationDefaults = getPostApiPodcastsFeedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPodcastsOpmlParseMutationKey() {
  return ['api', '/api/podcasts/opml/parse', 'POST'] as const
}

export function getPostApiPodcastsOpmlParseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.podcasts.opml.parse.post>[0]
      options?: Parameters<typeof client.api.podcasts.opml.parse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsOpmlParseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.podcasts.opml.parse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPodcastsOpmlParse<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.podcasts.opml.parse.post>[0]
            options?: Parameters<typeof client.api.podcasts.opml.parse.post>[1]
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
  const mutationDefaults = getPostApiPodcastsOpmlParseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPodcastsOpmlCreateMutationKey() {
  return ['api', '/api/podcasts/opml/create', 'POST'] as const
}

export function getPostApiPodcastsOpmlCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.podcasts.opml.create.post>[0]
      options?: Parameters<typeof client.api.podcasts.opml.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsOpmlCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.podcasts.opml.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPodcastsOpmlCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.podcasts.opml.create.post>[0]
            options?: Parameters<typeof client.api.podcasts.opml.create.post>[1]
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
  const mutationDefaults = getPostApiPodcastsOpmlCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPodcastsIdChecknewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.podcasts>['checknew']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/podcasts/{id}/checknew', toValue(params), keyArgs] as const
}

export function getApiPodcastsIdChecknewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.podcasts>['checknew']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPodcastsIdChecknewQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .podcasts(toValue(params))
        .checknew.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPodcastsIdChecknew<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPodcastsIdChecknewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.podcasts>['checknew']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPodcastsIdChecknewQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .podcasts(toValue(params))
          .checknew.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPodcastsIdClearQueueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
) {
  return ['api', '/api/podcasts/{id}/clear-queue', toValue(params)] as const
}

export function getApiPodcastsIdClearQueueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPodcastsIdClearQueueQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .podcasts(toValue(params))
        ['clear-queue'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPodcastsIdClearQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPodcastsIdClearQueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPodcastsIdClearQueueQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .podcasts(toValue(params))
          ['clear-queue'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPodcastsIdDownloadsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
) {
  return ['api', '/api/podcasts/{id}/downloads', toValue(params)] as const
}

export function getApiPodcastsIdDownloadsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.podcasts>['downloads']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPodcastsIdDownloadsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .podcasts(toValue(params))
        .downloads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPodcastsIdDownloads<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPodcastsIdDownloadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.podcasts>['downloads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPodcastsIdDownloadsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .podcasts(toValue(params))
          .downloads.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPodcastsIdSearchEpisodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options: Parameters<ReturnType<typeof client.api.podcasts>['search-episode']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/podcasts/{id}/search-episode', toValue(params), keyArgs] as const
}

export function getApiPodcastsIdSearchEpisodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options: Parameters<ReturnType<typeof client.api.podcasts>['search-episode']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPodcastsIdSearchEpisodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .podcasts(toValue(params))
        ['search-episode'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPodcastsIdSearchEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPodcastsIdSearchEpisodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.podcasts>['search-episode']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPodcastsIdSearchEpisodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .podcasts(toValue(params))
          ['search-episode'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiPodcastsIdDownloadEpisodesMutationKey() {
  return ['api', '/api/podcasts/{id}/download-episodes', 'POST'] as const
}

export function getPostApiPodcastsIdDownloadEpisodesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsIdDownloadEpisodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .podcasts(toValue(params))
        ['download-episodes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPodcastsIdDownloadEpisodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.podcasts>['download-episodes']['post']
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
  const mutationDefaults = getPostApiPodcastsIdDownloadEpisodesMutationOptions<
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

export function getPostApiPodcastsIdMatchEpisodesMutationKey() {
  return ['api', '/api/podcasts/{id}/match-episodes', 'POST'] as const
}

export function getPostApiPodcastsIdMatchEpisodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsIdMatchEpisodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .podcasts(toValue(params))
        ['match-episodes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPodcastsIdMatchEpisodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.podcasts>['match-episodes']['post']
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
  const mutationDefaults = getPostApiPodcastsIdMatchEpisodesMutationOptions<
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

export function getApiPodcastsIdEpisodeEpisodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0]>,
) {
  return [
    'api',
    '/api/podcasts/{id}/episode/{episodeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiPodcastsIdEpisodeEpisodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPodcastsIdEpisodeEpisodeIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .podcasts(toValue(params))
        .episode(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPodcastsIdEpisodeEpisodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPodcastsIdEpisodeEpisodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPodcastsIdEpisodeEpisodeIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .podcasts(toValue(params))
          .episode(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPodcastsIdEpisodeEpisodeIdMutationKey() {
  return ['api', '/api/podcasts/{id}/episode/{episodeId}', 'DELETE'] as const
}

export function getDeleteApiPodcastsIdEpisodeEpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPodcastsIdEpisodeEpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .podcasts(toValue(params))
        .episode(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPodcastsIdEpisodeEpisodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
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
  const mutationDefaults = getDeleteApiPodcastsIdEpisodeEpisodeIdMutationOptions<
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

export function getPatchApiPodcastsIdEpisodeEpisodeIdMutationKey() {
  return ['api', '/api/podcasts/{id}/episode/{episodeId}', 'PATCH'] as const
}

export function getPatchApiPodcastsIdEpisodeEpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPodcastsIdEpisodeEpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .podcasts(toValue(params))
        .episode(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPodcastsIdEpisodeEpisodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.podcasts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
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
  const mutationDefaults = getPatchApiPodcastsIdEpisodeEpisodeIdMutationOptions<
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

export function getApiSeriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.series>[0]>,
) {
  return ['api', '/api/series/{id}', toValue(params)] as const
}

export function getApiSeriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.series>[0]>,
  options?: Parameters<ReturnType<typeof client.api.series>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSeriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .series(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSeriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSeriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .series(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiSeriesIdMutationKey() {
  return ['api', '/api/series/{id}', 'PATCH'] as const
}

export function getPatchApiSeriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.series>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.series>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.series>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSeriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.series(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.series>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.series>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.series>['patch']>[1]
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
  const mutationDefaults = getPatchApiSeriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
